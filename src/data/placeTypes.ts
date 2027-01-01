import type React from 'react';

/** One tappable object. Items are drawn in list order, back to front. */
export type Item = { id: string; dutch: string; english: string; art: React.ReactNode };
export type Area = { id: string; title: string; dutch: string; floor: string; plain?: boolean; items: Item[] };
export type Place = { id: string; title: string; dutch: string; areas: Area[] };

export const item = (dutch: string, english: string, art: React.ReactNode): Item =>
  ({ id: english, dutch, english, art });
