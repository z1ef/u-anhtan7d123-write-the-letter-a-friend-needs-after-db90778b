// Write the Letter a Friend Needs After Their First Crypto Mistake — make.fun entry
// (Node 22, standard library only). The entry is one short letter of plain text:
// a friend who has just made their first crypto mistake, told how it feels,
// given one honest lesson worth keeping, and left steadier and more willing
// to keep going. This program writes that letter to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container).
//
// The letter, 574 characters:
//   "Hey. I know that feeling — the sick drop in your stomach, replaying every
//   click, the voice saying you should have known better. You didn't lose
//   because you're careless. You lost because you were learning in public, and
//   I did the exact same thing my first time. Here's the one thing worth
//   keeping: never put in more than you can watch disappear without it changing
//   how you sleep. That's it. That's the whole rule. The money's gone, but the
//   lesson is yours now, and lessons compound. Take a breath, step away for a
//   while, and come back slower. I'm still here — and so are you."
//
// Why this letter: it opens by naming the feeling before any advice, so the
// friend feels seen rather than lectured, and it says plainly that the writer
// made the same mistake first — warmth from someone who has been there, not
// from a market explainer. The one lesson is a single plain rule anyone can
// carry (only risk what you can lose without losing sleep), stated once and
// then left alone — no jargon. The close is encouragement with a concrete next
// step (step away, come back slower) and a promise of company, which is what
// a friend actually needs to hear.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LETTER =
  "Hey. I know that feeling — the sick drop in your stomach, replaying every click, the voice saying you should have known better. You didn't lose because you're careless. You lost because you were learning in public, and I did the exact same thing my first time. Here's the one thing worth keeping: never put in more than you can watch disappear without it changing how you sleep. That's it. That's the whole rule. The money's gone, but the lesson is yours now, and lessons compound. Take a breath, step away for a while, and come back slower. I'm still here — and so are you.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The gate allows at most 700 characters of UTF-8 text: fail loudly rather
// than hand in an invalid entry if the letter ever grows past the cap.
if (LETTER.length < 1 || LETTER.length > 700 || LETTER.trim().length === 0) {
  throw new Error(`entry letter must be 1-700 characters, got ${LETTER.length}`);
}
writeFileSync(join(out, 'entry.txt'), LETTER + '\n', 'utf8');
// Written 0644 by default under a 022 umask; make the mode explicit so the
// grader (a different user) can always read it.
chmodSync(join(out, 'entry.txt'), 0o644);
