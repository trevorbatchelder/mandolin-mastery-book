# Sunburst 2: Sunburst on Fretloom 1.0

Decided 2026-12-26:
- The base is a fork of Fretloom 1.0 (guitar-mastery-book, tag v1.0).
- The Quest gets a new mandolin curriculum.
- The new app is built as a preview in `/v2/`. The current Sunburst stays live at the root until the user says to switch.
- The master copy is `index.html` at the root of this repo (it was `v2/index.html` during the preview). The PC `pwa/src` build of Sunburst is no longer the master.

## Sunburst character to keep
- The name **Sunburst**, set in Fraunces italic, with the rosette emblem.
- The varnish sunburst background (deep amber to brown), maple panels with grain, and pearl pill buttons.
- Sun and Moon themes, both in the sunburst palette.
- Mandolin content:
  - four paired courses, G D A E, tuned in fifths, with the course sound (two strings ~9 ms apart, 7 cents off);
  - chop chords, double stops, tremolo, pick direction, fiddle tunes;
  - the Band (click, bass, guitar);
  - Listen ("That was clean").

## Phases
1. **Core and skin.**
   - Instrument constants (NS = 4, G D A E, MIDI 55 62 69 76) and string-count-generic drawing.
   - Course voice; no guitar samples.
   - Tuner references.
   - Sunburst palette, fonts, emblem and name.
   - Chords page on the mandolin families.
   - Pages not yet ported are hidden.
2. **Scales.** Sunburst's 7 scales and 43 patterns, open runs, positions and shifts, on the Fretloom Scales layout.
3. **Right Hand.** Pick direction, chop, tremolo and double stops (Sunburst drills), shown as Fretloom-style strum patterns. Fiddle-tune feels: reel, jig, waltz, bluegrass chop.
4. **Quest.** A mandolin curriculum, written new, in nine worlds:
   1. the instrument and its pairs;
   2. notes on the neck, in fifths;
   3. pick and rhythm, including chop;
   4. chords and harmony;
   5. intervals and keys;
   6. double stops and tremolo;
   7. scales and positions;
   8. fiddle tunes and styles;
   9. reading.

   Question generators get rewritten for four courses.
5. **Learn and Create.** Learn's nine subjects reworded for mandolin. Create checked against the four courses.
6. **Home polish, phone pass, then switch** `/v2/` to the root when the user says so.

## Status (2026-12-26)
All six phases are done. Sunburst 2 replaced the old app at the root on 2026-12-26.
- The old Sunburst is kept at `/classic/`, with its own offline cache (`sunburst-classic-*`). Its saved progress stays there; the new app keeps its own under `sb2.` keys.
- `/v2/` now redirects to the root and clears the preview's worker and caches.
- Every app on this site must clear only its own caches (`sunburst-root-*` here). The old worker cleared every cache on the origin, Fretloom's included.
- Build scripts used for the port (scales, right hand, staff, Learn, glossary) were one-off conversions of the data line; the result lives in `index.html`.
