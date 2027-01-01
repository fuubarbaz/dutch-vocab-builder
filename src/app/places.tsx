import React, { useCallback, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Stack, useRouter, useFocusEffect } from 'expo-router';
import { X, Star, House, ShoppingCart, HeartPulse, Landmark, TrainFront, Plane, Dumbbell, MapPin, Stethoscope, GraduationCap, Utensils, Signpost, PersonStanding } from 'lucide-react-native';

import Colors, { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { PLACES } from '@/data/places';
import { Best, loadBest, resetBest, starsFor } from '@/utils/placeScores';

const ICONS: Record<string, typeof MapPin> = {
  home: House, supermarket: ShoppingCart, hospital: HeartPulse, gemeente: Landmark,
  station: TrainFront, airport: Plane, sports: Dumbbell,
  doctor: Stethoscope, school: GraduationCap, restaurant: Utensils, street: Signpost, human: PersonStanding,
};

export default function PlacesScreen() {
  const theme = Colors[useColorScheme() ?? 'light'];
  const router = useRouter();
  const [best, setBest] = useState<Best>({});

  useFocusEffect(useCallback(() => { loadBest().then(setBest); }, []));

  const confirmReset = () => Alert.alert(
    'Reset stars?',
    'This clears your What’s That? stars for every topic. It cannot be undone.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => resetBest().then(() => setBest({})) },
    ],
  );

  const totalStars = PLACES.flatMap(p => p.areas).reduce((sum, a) => sum + starsFor(best[a.id] ?? 0), 0);
  const maxStars = PLACES.flatMap(p => p.areas).length * 3;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8} accessibilityRole="button" accessibilityLabel="Close">
          <X size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.title, { color: theme.text }]}>Wat is dat? · What’s That?</Text>
        <Text style={[styles.total, { color: theme.primary }]}>★ {totalStars}/{maxStars}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.intro, { color: theme.textSecondary }]}>
          Pick a topic, tap things to learn their names, then test yourself to earn stars.
        </Text>
        <View style={styles.grid}>
          {PLACES.map(place => {
            const earned = place.areas.reduce((sum, a) => sum + starsFor(best[a.id] ?? 0), 0);
            const Icon = ICONS[place.id] ?? MapPin;
            return (
              <Pressable
                key={place.id}
                onPress={() => router.push({ pathname: '/place' as any, params: { id: place.id } })}
                accessibilityRole="button"
                style={({ pressed }) => [styles.tile, { backgroundColor: theme.cardBackground, transform: [{ scale: pressed ? 0.96 : 1 }] }]}
              >
                <Icon size={40} color={theme.primary} />
                <Text style={[styles.tileTitle, { color: theme.text }]}>{place.title}</Text>
                <Text style={[styles.tileDutch, { color: theme.textSecondary }]}>{place.dutch}</Text>
                <View style={styles.stars}>
                  <Star size={14} color={theme.primary} fill={earned > 0 ? theme.primary : 'transparent'} />
                  <Text style={[styles.tileDutch, { color: theme.textSecondary }]}>{earned}/{place.areas.length * 3}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {totalStars > 0 && (
          <Pressable onPress={confirmReset} accessibilityRole="button" style={styles.reset}>
            <Text style={[styles.resetText, { color: theme.danger }]}>Reset my stars</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg },
  title: { fontSize: FontSize.body, fontWeight: FontWeight.bold },
  total: { fontSize: FontSize.subhead, fontWeight: FontWeight.bold },
  scroll: { padding: Spacing.lg, paddingTop: 0, gap: Spacing.md },
  intro: { fontSize: FontSize.footnote, lineHeight: 18 },
  reset: { alignSelf: 'center', padding: Spacing.md },
  resetText: { fontSize: FontSize.subhead, fontWeight: FontWeight.semibold },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: Spacing.md },
  tile: { width: '48%', alignItems: 'center', padding: Spacing.lg, borderRadius: BorderRadius.lg, gap: 2 },
  tileTitle: { fontSize: FontSize.subhead, fontWeight: FontWeight.bold },
  tileDutch: { fontSize: FontSize.caption },
  stars: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
});
