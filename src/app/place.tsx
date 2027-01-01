import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import Svg, { G } from 'react-native-svg';
import ConfettiCannon from 'react-native-confetti-cannon';
import { X, Volume2, Star } from 'lucide-react-native';

import Colors, { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useSettings } from '@/context/SettingsContext';
import { speak } from '@/utils/tts';
import { Face, UNIT, SIZE, WALL, onLeftWall, onRightWall } from '@/components/iso';
import { PLACES } from '@/data/places';
import { Area, Item } from '@/data/placeTypes';
import { saveBest, starsFor } from '@/utils/placeScores';

const HALF = SIZE * 0.866 * UNIT + 4;
const TOP = -WALL * UNIT - 4;
const VIEW_BOX = `${-HALF} ${TOP} ${HALF * 2} ${SIZE * UNIT - TOP + 4}`;

const QUESTIONS = 8;
const POINTS = [10, 5, 2]; // by attempt
const STREAK_BONUS = 2;

function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Quiz = {
  questions: Item[];
  index: number;
  misses: number;
  score: number;
  basePoints: number;
  streak: number;
  /** Set once the current question is over, until Next is tapped. */
  answered: boolean;
  message: string;
  done: boolean;
};

export default function PlaceScreen() {
  const theme = Colors[useColorScheme() ?? 'light'];
  const router = useRouter();
  const { speechRate } = useSettings();
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = PLACES.find(p => p.id === id) ?? PLACES[0];

  const [area, setArea] = useState<Area>(place.areas[0]);
  const [selected, setSelected] = useState<Item | null>(null);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  const say = (text: string) => speak(text, speechRate);

  const enter = (next: Area) => {
    setArea(next);
    setSelected(null);
    setQuiz(null);
  };

  const startQuiz = () => {
    const questions = shuffled(area.items).slice(0, QUESTIONS);
    setSelected(null);
    setQuiz({ questions, index: 0, misses: 0, score: 0, basePoints: 0, streak: 0, answered: false, message: '', done: false });
    say(questions[0].dutch);
  };

  const answer = (tapped: Item) => {
    if (!quiz || quiz.answered || quiz.done) return;
    const target = quiz.questions[quiz.index];
    if (tapped.id === target.id) {
      const base = POINTS[quiz.misses] ?? 0;
      const streak = quiz.misses === 0 ? quiz.streak + 1 : 0;
      const bonus = streak > 1 ? STREAK_BONUS : 0;
      setQuiz({
        ...quiz, streak, answered: true,
        score: quiz.score + base + bonus,
        basePoints: quiz.basePoints + base,
        message: `✅ Goed zo! +${base + bonus}${bonus ? ` (${streak} in a row)` : ''}`,
      });
      say(target.dutch);
    } else if (quiz.misses + 1 >= POINTS.length) {
      setQuiz({ ...quiz, streak: 0, answered: true, message: `❌ That was ${tapped.dutch}. ${target.dutch} means “${target.english}”.` });
    } else {
      setQuiz({ ...quiz, misses: quiz.misses + 1, streak: 0, message: `That's ${tapped.dutch} (${tapped.english}). Try again!` });
    }
  };

  const next = () => {
    if (!quiz) return;
    const index = quiz.index + 1;
    if (index >= quiz.questions.length) {
      saveBest(area.id, Math.round((quiz.basePoints / (quiz.questions.length * POINTS[0])) * 100));
      setQuiz({ ...quiz, done: true });
      return;
    }
    setQuiz({ ...quiz, index, misses: 0, answered: false, message: '' });
    say(quiz.questions[index].dutch);
  };

  const pick = (tapped: Item) => {
    if (quiz) return answer(tapped);
    setSelected(tapped);
    setFound(prev => new Set(prev).add(`${area.id}:${tapped.id}`));
    say(tapped.dutch);
  };

  const foundHere = area.items.filter(i => found.has(`${area.id}:${i.id}`)).length;
  const percent = quiz ? Math.round((quiz.basePoints / (quiz.questions.length * POINTS[0])) * 100) : 0;
  const target = quiz?.questions[quiz.index];

  const button = (label: string, onPress: () => void, primary = true) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[styles.button, { backgroundColor: primary ? theme.primary : theme.background }]}
    >
      <Text style={[styles.buttonText, { color: primary ? '#fff' : theme.text }]}>{label}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Pressable onPress={() => (quiz ? setQuiz(null) : router.back())} hitSlop={8} accessibilityRole="button" accessibilityLabel={quiz ? 'Stop quiz' : 'Close'}>
          <X size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.title, { color: theme.text }]}>{area.dutch}</Text>
        <Text style={[styles.count, { color: quiz ? theme.primary : theme.textSecondary }]}>
          {quiz ? `${quiz.score} pts` : `${foundHere}/${area.items.length}`}
        </Text>
      </View>

      {place.areas.length > 1 && !quiz && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={styles.tabs}>
          {place.areas.map(a => {
            const active = a.id === area.id;
            return (
              <Pressable
                key={a.id}
                onPress={() => enter(a)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.tab, { backgroundColor: active ? theme.primary : theme.cardBackground }]}
              >
                <Text style={[styles.tabText, { color: active ? '#fff' : theme.text }]}>{a.title}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      <View style={styles.room}>
        <Svg width="100%" height="100%" viewBox={VIEW_BOX}>
          <Face points={[[0, 0, 0], [SIZE, 0, 0], [SIZE, SIZE, 0], [0, SIZE, 0]]} fill={area.floor} />
          <Face points={onRightWall(0, SIZE, 0, WALL)} fill="#f3eee4" />
          <Face points={onLeftWall(0, SIZE, 0, WALL)} fill="#ddd5c7" />
          {area.items.map(i => (
            <G key={`${area.id}:${i.id}`} onPress={() => pick(i)}>{i.art}</G>
          ))}
        </Svg>
      </View>

      <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
        {quiz?.done ? (
          <View style={styles.centered}>
            <View style={styles.stars}>
              {[1, 2, 3].map(n => (
                <Star key={n} size={34} color={theme.primary} fill={n <= starsFor(percent) ? theme.primary : 'transparent'} />
              ))}
            </View>
            <Text style={[styles.word, { color: theme.text }]}>{quiz.score} points</Text>
            <View style={styles.row}>
              {button('Explore', () => setQuiz(null), false)}
              {button('Play again', startQuiz)}
            </View>
          </View>
        ) : quiz && target ? (
          <View style={styles.centered}>
            <Text style={[styles.small, { color: theme.textSecondary }]}>
              Question {quiz.index + 1} of {quiz.questions.length} · find
            </Text>
            <Pressable onPress={() => say(target.dutch)} style={styles.row} accessibilityRole="button" accessibilityLabel={`Play ${target.dutch}`}>
              <Text style={[styles.word, { color: theme.primary }]}>{target.dutch}</Text>
              <Volume2 size={24} color={theme.primary} />
            </Pressable>
            <Text style={[styles.message, { color: theme.text }]}>{quiz.message || 'Tap it in the picture.'}</Text>
            {quiz.answered && button(quiz.index + 1 === quiz.questions.length ? 'See score' : 'Next', next)}
          </View>
        ) : (
          <View style={styles.centered}>
            {selected ? (
              <Pressable onPress={() => say(selected.dutch)} style={styles.row} accessibilityRole="button" accessibilityLabel={`Play ${selected.dutch}`}>
                <View>
                  <Text style={[styles.word, { color: theme.primary }]}>{selected.dutch}</Text>
                  <Text style={[styles.message, { color: theme.text }]}>{selected.english}</Text>
                </View>
                <Volume2 size={26} color={theme.primary} />
              </Pressable>
            ) : (
              <Text style={[styles.message, { color: theme.textSecondary }]}>Tap things to learn their names.</Text>
            )}
            {button('Start quiz', startQuiz)}
          </View>
        )}
      </View>

      {quiz?.done && starsFor(percent) >= 2 && (
        <ConfettiCannon count={100} origin={{ x: Dimensions.get('window').width / 2, y: -20 }} fallSpeed={3000} fadeOut />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg },
  title: { fontSize: FontSize.subhead, fontWeight: FontWeight.bold },
  count: { fontSize: FontSize.footnote, fontWeight: FontWeight.bold },
  tabs: { flexGrow: 1, justifyContent: 'center', gap: Spacing.xs, paddingHorizontal: Spacing.md },
  tab: { paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md, borderRadius: BorderRadius.full },
  tabText: { fontSize: FontSize.footnote, fontWeight: FontWeight.semibold },
  room: { flex: 1, paddingHorizontal: Spacing.sm },
  card: { margin: Spacing.lg, padding: Spacing.lg, minHeight: 170, justifyContent: 'center', borderRadius: BorderRadius.lg },
  centered: { alignItems: 'center', gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stars: { flexDirection: 'row', gap: Spacing.xs },
  small: { fontSize: FontSize.caption },
  word: { fontSize: FontSize.title2, fontWeight: FontWeight.bold, textAlign: 'center' },
  message: { fontSize: FontSize.subhead, textAlign: 'center' },
  button: { paddingVertical: Spacing.sm + 2, paddingHorizontal: Spacing.xl, borderRadius: BorderRadius.md },
  buttonText: { fontSize: FontSize.subhead, fontWeight: FontWeight.bold },
});
