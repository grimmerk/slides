import type { Page, SlideMeta } from '@open-slide/core';
import { buildDeck } from './deck';

// Fukuoka Claude Meetup deck (2026-11-29). Shown in Japanese on stage; since the talk it opens
// in English. The EN / 日本語 switch in the footer (and on the cover) changes the language in
// place, and ?lang=ja opens it in Japanese.
// The content and the English talk script live in ./deck.tsx.
const deck = buildDeck('en');

export const design = deck.design;
export const notes = deck.notes;

export const meta: SlideMeta = {
  // The slide list shows this on one line under the cover and cuts it at
  // the card's width, which follows the window: keep it short.
  title: 'EN/日本語 · Fukuoka, JP · memsaga',
  createdAt: '2026-11-28T08:00:00.000Z',
};

export default deck.pages satisfies Page[];
