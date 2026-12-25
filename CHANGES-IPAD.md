# iPad pass (Koa session, 2026-12-25)

These changes were made directly in the **built** `index.html`, so they have to be carried back into the source
(`pwa/src/*.js`, the CSS, `build_book.py`) on the PC. Search `index.html` for `KOA-SESSION PORT`: there are 11 matches.
Phones (under 760 px wide) are unchanged. Headless screenshots of Chords, Scales and Rhythm at 390 px came out the same before and after.

## Where everything is

| # | Region in the built `index.html` | What changed | Fretloom source it follows | Where it belongs in the source |
|---|---|---|---|---|
| 1 | Second `<style>` block, appended just before its `</style>` (`/* KOA-SESSION PORT: the iPad layout system … */`) | **New CSS.** All iPad rules: `.kpage`, `.kpad`, `.kpad-stage`, `.kpad-panel`, `.kpad-list`, `.kkeys`, `.kfit`, `.kcard`, `.kbigbox`, `.kfacts`, plus the layouts `.kpad-open`, `.kpad-chop`, `.kpad-double`, `.kpad-scales` and `.kpad-rhythm`, upright and landscape. Restyled to the Workshop theme variables: spruce stage, glass panels, pearl for "on", gold for roots and the current chord. | `pwa/src/pad.css` (the layout system); Fretloom's Chords-on-the-iPad CSS (`.ch-fit`, `.ch-big`, `.ch-facts`, `.pad-open` areas); the Scales `.sp` and Right hand `.rh` pad rules | The book's CSS source, after the existing page CSS |
| 2 | `page('chords', …)` render, first line | **Hook.** `if (KPAD.matches) return kChordsPad(root);` | `PAGES.push({id:'chords'…})`: `if (CH_PAD.matches) return padOpen(…)` | `p_chords.js` (the `/* ---- p_chords.js ---- */` part) |
| 3 | `page('rhythm', …)` render, first line | **Hook.** `if (KPAD.matches) return kRhythmPad(root);` | Fretloom Right hand's pad branch | `p_rhythm.js` |
| 4 | `page('scales', …)`: first line, inside `draw()` before `pick.replaceChildren(…)`, and the final `root.append(…)` | **3 hooks.** `const kp = KPAD.matches ? kScalesPad() : null`, then `if (kp) kp.fill({…}); else pick.replaceChildren(…)`, then `root.append(kp ? kp.mount(view, run, stripBox) : …neckpanel…)`. The phone path is the old code, unchanged. | "Scales on the iPad": the page works out the run, then hands its choices to the pad | `p_scales.js` |
| 5 | **New JS block** between the end of `p_scales.js` and `/* ---- compass/pitch-engine.js ---- */`, from `KOA-SESSION PORT: the iPad layout system` to `end KOA-SESSION PORT (iPad)` | Everything below. Best kept as a new source file (e.g. `pwa/src/pad.js`) that `build_book.py` splices in after `p_scales.js`. | see below | new `pwa/src/pad.js` |
| 6 | `sw.js` | Cache version bumped to `mandolin-mastery-book-20261225090000`. `build_book.py` rewrites this on the next build anyway. | — | — |

## What the new JS block does (region 5)

**Shared**

- `KPAD` / `KWIDE`: `matchMedia('(min-width: 760px)')` and the same query plus landscape. When either changes, the current page is drawn again.
- `kFit()`: sets `--kvh` (the window height) and `--ktop` (where `#main` starts). The CSS computes
  `--kavail = --kvh − --ktop − 22px − safe-area-inset-bottom`, so a page fits under the top bar with no page scroll.
- `kPanel`, `kList`, `kSeg`: the labelled glass panel, the open list (title plus a one-line sub), and a segmented control.
- `kCols(n, ratio, aspect)`: Fretloom's `chCols()`, i.e. how many columns make n cards largest. `kFitGrid` attaches a
  `ResizeObserver`, so the column count follows each box's real size instead of a fixed ratio.
- `kCard(c)`: the mandolin's own `chordBox()` filling a card, with one line under it. `kBig(c)` is Fretloom's `chBig()`: the stage
  chord large, with **Notes** (the chord tones, spelled from the shape's own `notes`), **Course** (G D A E), **Fret** and **Finger**.

**Chord logic.** It uses only the mandolin's data, never Fretloom's guitar shapes.

- `kShape(root, q)`: the first-position shape where `D.chords` or `D.families` has one, otherwise the lowest `D.chopKeys` grip.
- `kSameRoot(root)` (Fretloom `chSameRoot`): every chord on that root in `D.families`, in family order. Major, Minor, 7 and m7 are filled
  from the chop grips when a family lacks that root.
- `kKey(pc, minor)` (Fretloom `chKey`):
  - Major keys: `D.chordsInKey[key]` rows (I ii iii IV V vi vii°) plus its V7.
  - Minor keys: the relative major's rows read from vi (i ii° III iv v VI VII) plus V7 from `kShape`.

**Chords (`kChordsPad`)**

The tools row holds Open / Chop / Double stops and, depending on the tab, Capo or Key.

- `kOpen`:
  - The stage shows the chord large beside its family's cards, with a Play button that cycles the family (`playShapes`) and lights each chord onto the stage.
  - Panels:
    - **Families**: First chords plus the 9 `D.families`, with mood lines (the part of each `feel` before " · ").
    - **Same root**.
    - **In the key of**: with a "Play the key" button.
  - Tapping any card plays it and puts it on the stage. The key panel stays put while you move inside it.
  - Capo 0–5 labels every card "sounds X".
  - Saved under `chords.fam`, `chords.capo` and `chords.sel.<family>`.
- `kChop`:
  - The stage holds the grip large and the key's three grips (D-, F- and C-shape) beside it.
  - Panels:
    - **Quality** (Major, Minor, 7th, m7).
    - **Key**: the 12 keys, each with the fret where its D-shape sits.
    - **Build it**: the stage grip course by course, using `BUILD_ORDER`.
  - Saved under `chords.q`, `chords.key` and `chords.grip`.
- `kDouble`: Thirds over Sixths for the chosen key, each in the chop grip that holds it (`chopFor`, the same logic as the phone), with Play on each row.

**Scales (`kScalesPad`)**

- Stage:
  - the key and scale as a title, with its feel line;
  - "what is in it": each degree over its note, spelled from the key's letter by `kSpell`, e.g. E blues ♭5 = B♭;
  - the neck, filling the room that is left;
  - the tab and the practice strip (no longer sticky).
- Panels: **Key** (12), **Scale** (7, each with its degrees), **Step** (the 4 steps plus that step's own options), **Labels**.

**Rhythm (`kRhythmPad`)**

- Stage: the drill card, unchanged (`drillCard`), filling the room.
- Panels:
  - **Drills**: every drill by section, with ✓ for passed ones.
  - **Band**: the mixer and the latency button, which on the phone sit behind ⋯.

## Porting notes

- The hooks in regions 2–4 are one line each. The phone code paths were not edited, except that the Scales `pick.replaceChildren`
  statement now sits after `if (kp) … else`.
- `PC_NAMES`, `KEYS12`, `chopFor`, `BUILD_ORDER`, `drillCard`, `MIX_PARTS`, `setPart`, `calibrate`, `practiceStrip`, `neck`, `tab`
  and `chordBox` are used as they are. The new block must come after `p_scales.js`, because it uses `SCALE_STEPS`, `SCALE_LABEL`,
  `NECK_KEYS` and `keyPc`, which are top-level `const`s. It runs before `start()`, which the pages need.
- The old `wide` listener in Chords (min-width 1100 px) no longer matters on the iPad, because the pad returns first. The phone still uses it below 760 px.
- Checked with a script:
  - every shape the iPad pages can show (all of `D.families`, `D.chords` and `D.chopKeys`, plus the key panels for all 24 keys), 579 shapes in all;
  - the notes were worked out on G3 D4 A4 E5 and compared with an independent table of qualities;
  - all are chord tones.
