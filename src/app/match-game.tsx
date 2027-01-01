import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, Dimensions, SafeAreaView,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withSequence,
} from 'react-native-reanimated';
import ConfettiCannon from 'react-native-confetti-cannon';
import {
  Puzzle, X, RotateCcw, Trophy, Star, Timer as TimerIcon, Shuffle,
} from 'lucide-react-native';

import Colors, { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { VOCABULARY_DATA } from '@/data/vocabulary';
import { useSRS } from '@/context/SRSContext';
import { Word } from '@/types';

// ─── Setup ──────────────────────────────────────────────────────────────────

type Mode = 'free' | 'review';
type Pairs = 6 | 8 | 10;
// 'open' shows every word; 'memory' hides them face down.
type Layout = 'open' | 'memory';

const PAIR_OPTIONS: Pairs[] = [6, 8, 10];

// Traffic signs live in a separate quiz domain (see quiz.tsx) and are excluded
// from the vocab pool the same way there.
const CATEGORIES = VOCABULARY_DATA.filter(c => c.id !== 'traffic_signs_parent');
const CATEGORY_TITLES = ['All Categories', ...CATEGORIES.map(c => c.title)];

function poolForCategory(title: string): Word[] {
  if (title === 'All Categories') return CATEGORIES.flatMap(c => c.words);
  return CATEGORIES.find(c => c.title === title)?.words ?? [];
}

/** Fisher–Yates — Math.random().sort() biases the order on most engines. */
function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Game types ─────────────────────────────────────────────────────────────

type CardT = { id: string; wordId: string; label: string };
type Phase = 'setup' | 'playing' | 'finished';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MatchGameScreen() {
  const theme = Colors[useColorScheme() ?? 'light'];
  const router = useRouter();
  const { getDueWords, recordReview } = useSRS();

  // ── Setup state ───────────────────────────────────────────────────────────
  const [category, setCategory] = useState('All Categories');
  const [mode, setMode] = useState<Mode>('free');
  const [layout, setLayout] = useState<Layout>('open');
  const [pairCount, setPairCount] = useState<Pairs>(8);
  const [setupError, setSetupError] = useState<string | null>(null);

  const categoryPool = useMemo(() => poolForCategory(category), [category]);
  const dueInSelection = useMemo(
    () => getDueWords(categoryPool).length,
    [categoryPool, getDueWords],
  );

  // ── Game state ─────────────────────────────────────────────────────────────
  const [phase, setPhase] = useState<Phase>('setup');
  const [words, setWords] = useState<Word[]>([]);
  const [cards, setCards] = useState<CardT[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [mismatchIds, setMismatchIds] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [usedFallback, setUsedFallback] = useState(false);

  // Pending flip-back / lock-in timers, cleared so one round can't leak into the next.
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  // Cards turned over so far, and avoidable mistakes per word.
  const seenCards = useRef(new Set<string>());
  const mistakes = useRef<Record<string, number>>({});

  useEffect(() => {
    if (phase !== 'playing') return;
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const startGame = useCallback(() => {
    let pool = categoryPool;
    let fallback = false;

    if (mode === 'review') {
      const due = getDueWords(categoryPool);
      if (due.length >= 2) {
        pool = due;
      } else {
        fallback = true; // too few due — fall back to the category instead of a dead end
      }
    }

    // No two words may share a card label, or a correct-looking pair gets rejected.
    const seen = new Set<string>();
    const unique = shuffled(pool).filter(w => {
      const labels = [w.dutch.trim().toLowerCase(), w.english.trim().toLowerCase()];
      if (labels.some(l => seen.has(l))) return false;
      labels.forEach(l => seen.add(l));
      return true;
    });

    const chosen = unique.slice(0, Math.min(pairCount, unique.length));
    if (chosen.length < 2) {
      setSetupError('Not enough words here — try a bigger category.');
      return;
    }

    const newCards: CardT[] = shuffled(
      chosen.flatMap(w => [
        { id: `${w.id}-nl`, wordId: w.id, label: w.dutch },
        { id: `${w.id}-en`, wordId: w.id, label: w.english },
      ]),
    );

    setSetupError(null);
    clearTimers();
    seenCards.current = new Set();
    mistakes.current = {};
    setUsedFallback(fallback);
    setWords(chosen);
    setCards(newCards);
    setFlipped([]);
    setMatchedIds(new Set());
    setMismatchIds(new Set());
    setMoves(0);
    setElapsed(0);
    setPhase('playing');
  }, [categoryPool, clearTimers, getDueWords, mode, pairCount]);

  const onCardPress = useCallback((card: CardT) => {
    if (flipped.length === 2 || flipped.includes(card.id) || matchedIds.has(card.id)) return;

    // Face up, tapping a second word in the same column just moves the selection.
    const isDutch = (id: string) => id.endsWith('-nl');
    if (layout === 'open' && flipped.length === 1 && isDutch(flipped[0]) === isDutch(card.id)) {
      setFlipped([card.id]);
      return;
    }

    const next = [...flipped, card.id];
    setFlipped(next);
    if (next.length < 2) return;

    setMoves(m => m + 1);
    const [aId, bId] = next;
    const a = cards.find(c => c.id === aId)!;
    const b = cards.find(c => c.id === bId)!;

    // Only a mistake if the right card had already been shown; a blind guess isn't.
    const partner = cards.find(c => c.wordId === a.wordId && c.id !== a.id)!;
    if (a.wordId !== b.wordId && (layout === 'open' || seenCards.current.has(partner.id))) {
      mistakes.current[a.wordId] = (mistakes.current[a.wordId] ?? 0) + 1;
    }
    seenCards.current.add(aId).add(bId);

    if (a.wordId === b.wordId) {
      // Brief pause so both faces are visible before they lock in as matched.
      timers.current.push(setTimeout(() => {
        setMatchedIds(prev => new Set(prev).add(aId).add(bId));
        setFlipped([]);
      }, 450));
    } else {
      setMismatchIds(new Set(next));
      timers.current.push(setTimeout(() => {
        setFlipped([]);
        setMismatchIds(new Set());
      }, 900));
    }
  }, [cards, flipped, layout, matchedIds]);

  // Completion — finalise once, and only touch SRS in Review mode.
  useEffect(() => {
    if (phase === 'playing' && words.length > 0 && matchedIds.size === words.length * 2) {
      setPhase('finished');
      if (mode === 'review' && !usedFallback) {
        words.forEach(w => {
          const count = mistakes.current[w.id] ?? 0;
          recordReview(w.id, count === 0 ? 4 : count === 1 ? 3 : 2);
        });
      }
    }
  }, [matchedIds, mode, phase, recordReview, usedFallback, words]);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const timeLabel = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  const stars = useMemo(() => {
    if (words.length === 0) return 1;
    const efficiency = moves / words.length;
    if (efficiency <= 1.5) return 3;
    if (efficiency <= 2.2) return 2;
    return 1;
  }, [moves, words.length]);

  const backToSetup = () => {
    clearTimers();
    setPhase('setup');
  };

  // ── Setup screen ─────────────────────────────────────────────────────────

  if (phase === 'setup') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.gameHeader, { borderBottomColor: theme.border }]}>
          <Pressable onPress={() => router.back()} hitSlop={8} accessibilityLabel="Close">
            <X size={24} color={theme.text} />
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.introRow}>
            <Puzzle size={22} color={theme.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.introTitle, { color: theme.text }]}>Match</Text>
              <Text style={[styles.introSub, { color: theme.textSecondary }]}>
                {layout === 'open'
                  ? 'Tap a Dutch word, then its English meaning.'
                  : 'Flip two cards at a time and remember where each word is.'}
              </Text>
            </View>
          </View>

          <Text style={[styles.label, { color: theme.textSecondary }]}>CATEGORY</Text>
          <View style={styles.chipWrap}>
            {CATEGORY_TITLES.map(title => {
              const active = title === category;
              return (
                <Pressable
                  key={title}
                  onPress={() => setCategory(title)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primary : theme.cardBackground,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#fff' : theme.text }]}>{title}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.label, { color: theme.textSecondary }]}>MODE</Text>
          <View style={styles.modeRow}>
            <Pressable
              onPress={() => setMode('free')}
              style={[
                styles.modeCard,
                { backgroundColor: theme.cardBackground, borderColor: mode === 'free' ? theme.primary : theme.border },
              ]}
            >
              <Shuffle size={18} color={mode === 'free' ? theme.primary : theme.textSecondary} />
              <Text style={[styles.modeTitle, { color: theme.text }]}>Free Play</Text>
              <Text style={[styles.modeSub, { color: theme.textSecondary }]}>Any words from the category</Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('review')}
              style={[
                styles.modeCard,
                { backgroundColor: theme.cardBackground, borderColor: mode === 'review' ? theme.primary : theme.border },
              ]}
            >
              <TimerIcon size={18} color={mode === 'review' ? theme.primary : theme.textSecondary} />
              <Text style={[styles.modeTitle, { color: theme.text }]}>Review Due</Text>
              <Text style={[styles.modeSub, { color: theme.textSecondary }]}>
                {dueInSelection > 0 ? `${dueInSelection} word${dueInSelection === 1 ? '' : 's'} due` : 'Nothing due — uses the category'}
              </Text>
            </Pressable>
          </View>

          <Text style={[styles.label, { color: theme.textSecondary }]}>CARDS</Text>
          <View style={styles.chipWrap}>
            {([['open', 'Face up'], ['memory', 'Memory (face down)']] as const).map(([value, title]) => {
              const active = value === layout;
              return (
                <Pressable
                  key={value}
                  onPress={() => setLayout(value)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primary : theme.cardBackground,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#fff' : theme.text }]}>{title}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.label, { color: theme.textSecondary }]}>PAIRS</Text>
          <View style={styles.chipWrap}>
            {PAIR_OPTIONS.map(n => {
              const active = n === pairCount;
              return (
                <Pressable
                  key={n}
                  onPress={() => setPairCount(n)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.primary : theme.cardBackground,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#fff' : theme.text }]}>{n} pairs</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {/* Outside the scroll view so it is never below the fold. */}
        <View style={styles.footer}>
          {setupError && (
            <Text style={[styles.errorText, { color: theme.danger }]}>{setupError}</Text>
          )}

          <Pressable
            onPress={startGame}
            style={[styles.startBtn, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.startBtnText}>Start</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // ── Results screen ───────────────────────────────────────────────────────

  if (phase === 'finished') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background, justifyContent: 'center' }]}>
        <Stack.Screen options={{ title: 'Match', headerShown: false }} />
        <View style={styles.resultsWrap}>
          <Trophy size={56} color={theme.primary} />
          <Text style={[styles.resultsTitle, { color: theme.text }]}>Well done!</Text>

          <View style={styles.starsRow}>
            {[1, 2, 3].map(i => (
              <Star
                key={i}
                size={32}
                color={theme.primary}
                fill={i <= stars ? theme.primary : 'transparent'}
              />
            ))}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.text }]}>{moves}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>moves</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.text }]}>{timeLabel}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>time</Text>
            </View>
          </View>

          {mode === 'review' && !usedFallback && (
            <Text style={[styles.reviewNote, { color: theme.textSecondary }]}>
              {words.length} word{words.length === 1 ? '' : 's'} marked as reviewed.
            </Text>
          )}

          <View style={styles.resultsBtnRow}>
            <Pressable
              onPress={backToSetup}
              style={[styles.resultsBtn, styles.resultsBtnSecondary, { borderColor: theme.border }]}
            >
              <RotateCcw size={16} color={theme.text} />
              <Text style={[styles.resultsBtnTextSecondary, { color: theme.text }]}>Change setup</Text>
            </Pressable>
            <Pressable
              onPress={() => router.back()}
              style={[styles.resultsBtn, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.resultsBtnText}>Done</Text>
            </Pressable>
          </View>
        </View>

        {stars >= 2 && (
          <ConfettiCannon
            count={120}
            origin={{ x: Dimensions.get('window').width / 2, y: -20 }}
            fallSpeed={3000}
            fadeOut
          />
        )}
      </SafeAreaView>
    );
  }

  // ── Playing screen ───────────────────────────────────────────────────────

  const numColumns = pairCount === 6 ? 3 : 4;
  const gridGap = Spacing.sm;
  const cardSize = (SCREEN_WIDTH - Spacing.lg * 2 - gridGap * (numColumns - 1)) / numColumns;
  const columnWidth = (SCREEN_WIDTH - Spacing.lg * 2 - gridGap) / 2;

  const renderCard = (card: CardT, width: number, height: number) => (
    <MatchCard
      key={card.id}
      card={card}
      width={width}
      height={height}
      faceUp={layout === 'open'}
      isSelected={flipped.includes(card.id)}
      isMatched={matchedIds.has(card.id)}
      shouldShake={mismatchIds.has(card.id)}
      onPress={() => onCardPress(card)}
      theme={theme}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.gameHeader, { borderBottomColor: theme.border }]}>
        <Pressable onPress={backToSetup} hitSlop={8}>
          <X size={24} color={theme.text} />
        </Pressable>
        <View style={styles.gameStatsRow}>
          <Text style={[styles.gameStat, { color: theme.textSecondary }]}>{moves} moves</Text>
          <Text style={[styles.gameStat, { color: theme.textSecondary }]}>{timeLabel}</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      {usedFallback && (
        <Text style={[styles.fallbackNote, { color: theme.textSecondary }]}>
          Too few words are due, so this round uses the category. Reviews aren’t recorded.
        </Text>
      )}

      {layout === 'open' ? (
        // Dutch on the left, English on the right.
        <ScrollView contentContainerStyle={styles.columns}>
          {['-nl', '-en'].map(side => (
            <View key={side} style={{ gap: gridGap }}>
              {cards.filter(c => c.id.endsWith(side)).map(c => renderCard(c, columnWidth, 56))}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.grid}>
          {cards.map(c => renderCard(c, cardSize, cardSize))}
        </View>
      )}
    </SafeAreaView>
  );
}

// ─── Card ───────────────────────────────────────────────────────────────────

function MatchCard({
  card, width, height, faceUp, isSelected, isMatched, shouldShake, onPress, theme,
}: {
  card: CardT;
  width: number;
  height: number;
  faceUp: boolean;
  isSelected: boolean;
  isMatched: boolean;
  shouldShake: boolean;
  onPress: () => void;
  theme: typeof Colors.light;
}) {
  const flip = useSharedValue(faceUp ? 1 : 0);
  const shakeX = useSharedValue(0);
  const revealed = faceUp || isSelected || isMatched;
  const highlighted = faceUp && isSelected && !isMatched;

  useEffect(() => {
    flip.value = withTiming(revealed ? 1 : 0, { duration: 260 });
  }, [flip, revealed]);

  useEffect(() => {
    if (!shouldShake) return;
    shakeX.value = withSequence(
      withTiming(-6, { duration: 45 }),
      withTiming(6, { duration: 45 }),
      withTiming(-4, { duration: 45 }),
      withTiming(4, { duration: 45 }),
      withTiming(0, { duration: 45 }),
    );
  }, [shakeX, shouldShake]);

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${flip.value * 180}deg` }, { translateX: shakeX.value }],
    opacity: flip.value > 0.5 ? 0 : 1,
  }));
  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${180 + flip.value * 180}deg` }, { translateX: shakeX.value }],
    opacity: flip.value > 0.5 ? 1 : 0,
  }));

  return (
    <Pressable
      onPress={onPress}
      disabled={isMatched || (!faceUp && isSelected)}
      // Without this a screen reader reads the face-down answer.
      accessibilityRole="button"
      accessibilityLabel={revealed ? card.label : 'Hidden card'}
      accessibilityState={{ selected: highlighted }}
      style={{ width, height }}
    >
      <Animated.View
        style={[
          styles.cardFace,
          frontStyle,
          { backgroundColor: theme.primary },
        ]}
      >
        <Puzzle size={Math.min(width, height) * 0.32} color="#fff" />
      </Animated.View>
      <Animated.View
        style={[
          styles.cardFace,
          backStyle,
          {
            backgroundColor: isMatched ? theme.successLight : theme.cardBackground,
            borderColor: isMatched ? theme.success : highlighted ? theme.primary : theme.border,
            borderWidth: isMatched || highlighted ? 2 : 1,
          },
        ]}
      >
        <Text
          numberOfLines={3}
          adjustsFontSizeToFit
          style={[styles.cardLabel, { color: isMatched ? theme.success : theme.text }]}
        >
          {card.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl, gap: Spacing.md },

  introRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  introTitle: { fontSize: FontSize.body, fontWeight: FontWeight.bold },
  introSub: { fontSize: FontSize.footnote, lineHeight: 18, marginTop: 2 },

  label: {
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.5,
    marginTop: Spacing.sm,
  },

  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  chipText: { fontSize: FontSize.footnote, fontWeight: FontWeight.semibold },

  modeRow: { flexDirection: 'row', gap: Spacing.sm },
  modeCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    padding: Spacing.md,
    gap: 4,
  },
  modeTitle: { fontSize: FontSize.subhead, fontWeight: FontWeight.semibold, marginTop: 4 },
  modeSub: { fontSize: FontSize.caption, lineHeight: 15 },

  errorText: { fontSize: FontSize.footnote, textAlign: 'center' },

  footer: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, gap: Spacing.sm },
  startBtn: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  startBtnText: { color: '#fff', fontSize: FontSize.subhead, fontWeight: FontWeight.bold },

  gameHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  gameStatsRow: { flexDirection: 'row', gap: Spacing.lg },
  gameStat: { fontSize: FontSize.footnote, fontWeight: FontWeight.semibold },

  fallbackNote: {
    fontSize: FontSize.caption,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  columns: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    padding: 4,
  },
  cardLabel: {
    fontSize: FontSize.caption,
    fontWeight: FontWeight.semibold,
    textAlign: 'center',
  },

  resultsWrap: { alignItems: 'center', padding: Spacing.xl, gap: Spacing.sm },
  resultsTitle: { fontSize: FontSize.title1, fontWeight: FontWeight.bold, marginTop: Spacing.sm },
  starsRow: { flexDirection: 'row', gap: Spacing.xs, marginVertical: Spacing.sm },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
    marginTop: Spacing.md,
  },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: FontSize.title2, fontWeight: FontWeight.bold },
  statLabel: { fontSize: FontSize.caption },
  statDivider: { width: StyleSheet.hairlineWidth, height: 32 },
  reviewNote: { fontSize: FontSize.footnote, marginTop: Spacing.md, textAlign: 'center' },

  resultsBtnRow: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xl, width: '100%' },
  resultsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  resultsBtnSecondary: { borderWidth: 1, backgroundColor: 'transparent' },
  resultsBtnText: { color: '#fff', fontSize: FontSize.subhead, fontWeight: FontWeight.bold },
  resultsBtnTextSecondary: { fontSize: FontSize.subhead, fontWeight: FontWeight.semibold },
});
