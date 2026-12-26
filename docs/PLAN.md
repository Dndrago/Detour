# Detour, version A: build plan

Approved design: https://claude.ai/artifact/NHe4E3RWfWEqQ9Cb1VBRNt (summarised here so builders need nothing else).

## The game in one breath

Detour is a free daily browser game. Each day everyone gets the same run of up to 10 questions, such as
"Name a pizza topping". A **safe** answer is one other players have already given, but **not one of the top
three**. A top-three answer ends the run instantly ("Gridlocked"). An answer nobody has used, or one we do
not recognise, is a **dead end**: the player tries again while the timer keeps running. Running out of time
ends the run ("Out of fuel").

The world is a simple, smooth, stylised 3D night city. The player is a single amber headlight. The crowd is
the jammed main roads full of red tail lights. Each safe answer turns the headlight down a side street and
the road builds ahead. Leaving the city is meant to feel almost impossible: reaching the Open Road should be
a rare event players celebrate, not an expectation.

Pitch for new players (use this voice): "Say something other people have said. Just not what everyone said.
Most drivers never leave the city."

## Districts and timers

`safeCount` is the number of safe answers so far. The district a player is in, and the one shown on results:

| safeCount | District id | Name | Question timer for the next question |
| --- | --- | --- | --- |
| 0-1 | `downtown` | Downtown | 15 s |
| 2-3 | `backstreets` | Back Streets | 15 s |
| 4-5 | `overpass` | The Overpass | 13 s |
| 6-7 | `tunnels` | The Tunnels | 12 s |
| 8-9 | `pass` | The Pass | 10 s |
| 10 | `openroad` | Open Road | run complete, "You left the city" |

Timer by question index (0-based): `[15,15,15,15,13,13,12,12,10,10]`.

## Look

- Colours: night sky `#232A56` (page base), asphalt `#191B24` (roads and the answer box only), sodium amber
  `#F5B83D` (you, primary actions), brake red `#E5323F` (top three, gridlock), highway-sign green `#1E6B47`
  with white text (safe), reflector white `#EEF0F6` (text). Amber always means you, red always means the
  crowd, never decorative. Every result also has a word or icon, never colour alone. Colour-blind setting
  swaps red to orange `#F07A1A` and green to blue `#1F5FA8`.
- Type: Overpass (headings, signs, numbers; weight 800, tight tracking) and Figtree (body). Google Fonts.
  Sentence case everywhere. No all-caps labels, no eyebrows above every heading, no em dashes in visible text,
  no `01 / 06` counters, no "scroll" cue, no arrow glyphs appended to buttons, no gradient text, no neon glow.
- Answers are shown as road signs; nothing else uses sign styling.
- Primary button: amber road sign, 2px reflector-white inner border, 10px radius, Overpass 800 17px, 56px tall,
  full width on phones. Hover lifts 2px (120ms ease-out). Press drops 1px, scale .98 (80ms). Focus: 3px
  reflector-white ring, 3px offset. Disabled: night-sky fill, dashed 2px border at 40% white.
- Answer input: asphalt well, 2px dashed lane line under it, placeholder "Type your answer", Enter submits.
- Timer: thin amber fuel gauge under the input draining over the question's seconds, seconds on the right,
  turns red under 5 s and pulses once a second (no pulse with reduced motion).
- Safe: answer becomes a green sign sliding in (220ms), then the road bends / camera follows (600ms).
- Dead end: yellow-bordered sign "Dead end. Nobody's said that. Try another." Input shakes once (180ms),
  clears, refocuses. Timer keeps running.
- Gridlocked: input locks, red spreads from the edges, tail lights fill the road (900ms), then the cause:
  "#2 answer: Pepperoni". Results at ~1400ms.

## Architecture

Static site, plain HTML/CSS/JS ES modules, no build step, no framework. three.js r188 is vendored at
`vendor/three.module.min.js` and imported through an import map as `three`.

```
index.html            home page: scroll-driven 3D flight + returning-player fast lane
play.html             the daily run: tutorial, question, results, already-played
css/tokens.css        colours, type, spacing, motion tokens (shared)
css/base.css          reset, buttons, signs, focus, top bar (shared)
css/home.css, css/play.css
js/data/questions.js  questions and day schedule (content)
js/game/*.js          pure game logic, no DOM (tested with node --test)
js/world/world.js     the 3D city (createWorld) + helpers in js/world/
js/ui/*.js            shared UI helpers (top bar, settings, fallback scene)
js/home.js, js/play.js page controllers
tests/*.test.js       node:test unit tests for js/game and js/data
```

Run tests: `npm test` (or `node --test tests/*.test.js`). Serve locally: `npx serve .` or `python3 -m http.server`.

## Contracts

### `js/data/questions.js`

```js
export const QUESTIONS = [
  {
    id: 'pizza-topping',
    prompt: 'Name a pizza topping',
    topic: 'food',            // food, brands, places, everyday, entertainment, sport, nature, people
    difficulty: 1,            // 1 easy .. 5 brutal
    top3: [                   // ordered, rank 1 first. These are banned.
      { answer: 'Pepperoni', aliases: ['peperoni'] },
      { answer: 'Cheese', aliases: ['mozzarella', 'extra cheese'] },
      { answer: 'Mushroom', aliases: ['mushrooms'] },
    ],
    used: [                   // answers people commonly give that are NOT top three: these are safe
      { answer: 'Pineapple', aliases: ['ananas'] },
      // ... 15-40 entries for normal questions, fewer for hard late questions
    ],
  },
];
export const DAYS = [ ['id1', ... 'id10'], ... ];   // 3 days x 10 ids, easy to hard
export const LAUNCH_DATE = '2026-12-27';             // run #1
```

Plurals and simple spelling variants are handled by matching, so aliases are for genuinely different
spellings and synonyms. Questions 9 and 10 of each day must be genuinely hard: narrow categories where the
top three dominate and the safe list is short, so leaving the city is rare.

### `js/game/` (pure, no DOM, no globals)

- `normalize.js`: `normalize(str) -> string` lower-case, trim, strip accents and punctuation, drop leading
  "the/a/an", collapse spaces. `singular(str)` light plural stripping.
- `match.js`: `classifyAnswer(input, question) -> { result, answer, rank }` where `result` is
  `'banned' | 'safe' | 'deadend' | 'empty'`, `answer` is the canonical answer matched (or null), `rank` is 1-3
  for banned. Exact/alias/singular match first across both lists; otherwise fuzzy (Damerau-Levenshtein:
  0 typos under 4 chars, 1 typo for 4-8, 2 for 9+), nearest wins, ties prefer safe.
- `daily.js`: `getDaily({ date, questions, days, launchDate }) -> { runNumber, dayIndex, dateKey, questions }`
  using the player's local date. `runNumber` = days since launch + 1 (min 1). `dayIndex` = (runNumber-1) mod
  days.length. Also `msUntilNextRun(now)`.
- `districts.js`: `DISTRICTS` (array of `{ id, name, minSafe }`), `districtFor(safeCount)`,
  `timeLimitFor(questionIndex)`.
- `run.js`: `createRun({ questions, now = () => Date.now() })` returning an object with
  `state` (`{ index, safeCount, status: 'ready'|'playing'|'gridlocked'|'outoffuel'|'escaped', answers: [] }`),
  `current()` (current question), `start()`, `submit(input)` -> `{ result, answer, rank, status,
  districtChanged, district }`, `timeout()`, `timeLimit()`, `summary()` -> `{ safeCount, total, status,
  district, endedOn: { prompt, input, answer, rank } | null, answers }`. Dead ends do not advance.
- `storage.js`: `createStore(backend = globalThis.localStorage)` with `getProfile()`, `saveResult(runNumber,
  dateKey, summary)`, `getResult(runNumber)`, `streak()`, `bestDistrict()`, `markTutorialSeen()`,
  `tutorialSeen()`, `getSettings()`, `setSettings(patch)` (`{ sound: false, colorblind: false }`). One key
  `detour:v1`, JSON, survives bad JSON. Streak counts consecutive run numbers played.
- `share.js`: `shareText({ runNumber, summary, streak }) -> string`, e.g.

  ```
  Detour #3
  🟩🟩🟩🟩🟩🟩🟩🟥
  Reached The Tunnels, 7/10 · Streak 3
  ```

  🟩 per safe answer, then 🟥 for gridlock or ⏱️ for out of fuel; escaped ends with 🌅 and
  "Left the city, 10/10".

Testing aid: `play.html?replay=1` ignores today's saved result; `?day=N` forces a day index.

### `js/world/world.js`

```js
export async function createWorld(canvas, { mode = 'home' | 'game', reducedMotion = false } = {})
// returns null if WebGL is unavailable (caller shows the CSS fallback scene)
world.tier            // 'high' | 'low'
world.setScroll(p)    // home: 0..1 progress along the home flight (smoothed internally)
world.setPointer(nx, ny | null) // -1..1 screen coords; traffic swerves around it
world.goToDistrict(i, { instant }) -> Promise   // game: 0..5
world.takeSideStreet() -> Promise  // safe answer: headlight turns, road ribbon grows (~600ms)
world.deadEnd()                    // small refusal beat
world.gridlock() -> Promise        // red flood, ~900ms
world.escape() -> Promise          // sunrise celebration on the Open Road
world.setDim(on)                   // dim/slow behind the question UI
world.setPaused(on); world.dispose()
```

Home flight stops (scroll progress): 0.00 Downtown rooftops over the jammed avenue (arrival) · 0.20 Back
Streets with a billboard (the rule is shown) · 0.40 The Overpass high above the city (how a run works) · 0.60
The Tunnels (the peak: the dive underground, traffic swerving around the pointer) · 0.80 The Pass above the
clouds · 1.00 Open Road at sunrise (tonight's run, CTA).

Budget: under 30 draw calls, under 60k triangles, under 2,000 traffic points on phones, pixel ratio capped
1.5 phone / 2 desktop, 60 fps target, auto step-down if frames exceed 20 ms, render only when needed, stop
when hidden, handle `webglcontextlost`. Unlit materials only, no shadows, no model files, everything
generated in code with a seeded RNG.

## Placeholders (online features, not working in version A)

Leaderboard and "How you compare" chart appear on results and on the home page as clearly marked previews:
"Example data. Real rankings arrive when online play launches." Never present them as real player data.

## Order

1. Content and game logic (test-first) in parallel with the 3D world and the UI shell.
2. Integrate: play.html flow, home page.
3. Verify: unit tests, headless screenshots at desktop 1440x900, phone 390x844, reduced motion; console clean.
4. Review pass, fixes, PR.
