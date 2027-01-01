import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'places_best_v1';

/** Best quiz score per area, as a percentage of the base maximum. */
export type Best = Record<string, number>;

export async function loadBest(): Promise<Best> {
  try {
    return JSON.parse((await AsyncStorage.getItem(KEY)) ?? '{}');
  } catch {
    return {};
  }
}

export async function saveBest(areaId: string, percent: number) {
  const best = await loadBest();
  if (percent > (best[areaId] ?? 0)) {
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...best, [areaId]: percent }));
  }
}

export const resetBest = () => AsyncStorage.removeItem(KEY);

export const starsFor = (percent: number) => (percent >= 85 ? 3 : percent >= 60 ? 2 : percent > 0 ? 1 : 0);
