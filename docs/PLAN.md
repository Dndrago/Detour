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
js/drive/             the 3D road (see Updates 7, 11 and 13); js/world/ is the older city, which only the tutorial uses, and the shared palettes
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

### `js/world/world.js` (removed in Update 11, kept here as history)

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

## Update 2: stars, percentage, secret roads, endless mode

Decided with Divine on 2026-12-26: no distance score. Players compare by **district reached first, then stars**, and
the results show **"You beat X% of drivers"**. Answers take different kinds of road. Some answers are secret and
open a hidden road. An **endless mode** sits alongside the daily run.

### Road kinds

Each safe answer takes one of four roads, decided by where it sits in the question's lists:

| Road | Which answers | Reward | Look | Share emoji |
| --- | --- | --- | --- | --- |
| `close` Close call | `used[0..2]`, the three most popular safe answers (just below the top three) | 1 star | Fast amber road hugging the jammed main road | 🟧 |
| `side` Side street | the middle of `used` | none | Normal amber side street | 🟩 |
| `alley` Back alley | the last third of `used` (only when `used` has 6+ entries) | none | Narrow, winding, dimmer road | 🟦 |
| `secret` Secret road | an answer in the question's `secret` list | 1 gold star | A skyway that lifts off the street, white-violet `#C9B8FF` glow | ⭐ |

`used` must therefore be ordered most popular first. Brutal questions with short lists: `used[0..1]` are close calls.

### Data additions (`js/data/questions.js`)

- Every question gains `secret`: 1-2 entries (same `'Answer|alias'` format, expanded to `{ answer, aliases }`).
  A secret answer is a correct, clever, slightly surprising answer that is NOT in `top3` or `used`. Example for
  "Name a pizza topping": `'Haggis'`.
- `used` lists reordered by estimated popularity, most popular first.
- New export `ENDLESS`: ids of 40 extra questions that never appear in `DAYS`, so endless mode cannot spoil a daily
  run. `QUESTIONS` grows to 70. Endless questions span difficulty 1-4.

### Logic additions (`js/game/`)

- `classifyAnswer` also returns `road`: `'close' | 'side' | 'alley' | 'secret' | null` (null unless safe). Secret
  answers count as safe. Matching rules are unchanged; exact matches beat fuzzy ones across all lists.
- `createRun({ questions, mode = 'daily' | 'endless', now })`.
  - Each answer record gains `road`. `submit` returns `road` too.
  - `summary()` gains `stars` (close calls), `goldStars` (secret roads), `roads` (array of road per safe answer, in
    order), `secrets` (array of `'questionId:Answer'` found), `mode`.
  - Daily: unchanged (10 safe = `'escaped'`).
  - Endless: never `'escaped'` by count; ends on gridlock or out of fuel; if the question list runs out the status
    is `'cleared'`. District in endless = `ENDLESS_DISTRICT(safeCount)` = `DISTRICTS[Math.floor(safeCount / 2) % 5]`
    (loops Downtown to The Pass). Timer in endless = `timeLimitFor(Math.min(index, 9))`.
- `percentile.js`: `rankScore(summary) = safeCount * 100 + (stars + goldStars) * 10 + goldStars` and
  `estimatePercentile(summary) -> 1..99`, the share of a fixed, documented model distribution of daily outcomes
  (roughly matching the home chart: 41% end in Downtown, 27% Back Streets, 16% Overpass, 10% Tunnels, 5% Pass,
  1% Open Road, with stars spread within each) that this summary beats. It is an estimate until real player data
  exists in version B; the UI must label it "estimated".
- `share.js`: one emoji per safe answer by road (🟧 🟩 🟦 ⭐), then 🟥 gridlock or ⏱️ out of fuel, or 🌅 escaped.

  ```
  Detour #3
  🟧🟩🟩⭐🟧🟦🟩🟥
  The Tunnels · 3★ · Beat 72% of drivers
  ```

  Endless: `Detour Endless` / emoji line (cap at 20 squares, then `+N`) / `14 safe in a row · 3★`.
- `storage.js`: `addSecrets(keys)`, `secretsFound()` (unique, persisted), `endlessBest()`, `saveEndlessBest(n)`
  (keeps the max). Endless runs never touch the daily result or streak.

### World additions

- `takeSideStreet(kind = 'side')` with the four looks in the table. `secret` should be the most spectacular beat in
  the game: the ribbon lifts into the air as a skyway, a burst of white-violet sparkles, ~900ms.
- `goToDistrict(i)` must handle going backwards (endless loops from The Pass back to Downtown): quick fade to the
  new district rather than flying back.

### UI additions

- Feedback after a safe answer: "Close call. One star." / "Side street." / "Back alley." / "Secret road. Gold star."
  The sign colour stays green for safe; the road kind is shown with a small icon and the word.
- Star counter in the question screen header (stars and gold stars).
- Results: the headline stays the district; under it "3★ · You beat 72% of drivers (estimated)". The route map
  marks each answer with its road kind and stars. "Secret roads found: 4 of N" (N = secret entries in daily
  questions).
- Endless mode: `play.html?mode=endless`. Entry points: a secondary button under the daily CTA on the home page
  ("Endless drive") with one line "Keep going until you're caught. Doesn't count for your streak.", a button on
  the daily results and already-played screens ("Keep driving in Endless"). Endless HUD shows "Safe in a row: N"
  and the best. Questions drawn from `ENDLESS` shuffled, then the daily questions of past days only (never today's
  or future days'). Endless results: count, stars, best, share, "Drive again".

## Update 3: redemption run, yesterday's run, first-visit tour

Decided with Divine on 2026-12-27 after the friends test.

### Schedule

`js/data/questions.js` exports `SCHEDULE = [...DAYS, ...EXTRA_SETS]` (9 sets of 10). Pages pass `days: SCHEDULE` to
`getDaily`, so the daily run cycles every 9 days. Endless "past days" uses `SCHEDULE` too.

### Daily run (unchanged)

The first run of the day is the only one that counts: streak, stars, percentile, leaderboard and share.

### Redemption run

- Offered once per day, after the daily run ends in gridlock or out of fuel, wherever it ended. Not offered after an
  escape (10/10). The cut-off is a constant `REDEMPTION_MAX_QUESTION` in `js/game/run.js` (default `Infinity` =
  always offered; set it to 2 to offer it only when caught on question 1 or 2).
- Same 10 questions as today's daily run, from question 1. Every answer the player already gave in today's daily run
  (safe, banned or dead end, matched to its canonical answer, or the raw normalized input when it was a dead end) is
  **blocked** for that question: `submit` returns `result: 'blocked'`, which does not advance and does not end the run
  (the timer keeps running). Feedback: "You used that this morning. Pick another."
- `createRun({ questions, mode: 'redemption', blocked })` where `blocked` is `{ [questionId]: [canonical or normalized
  input, ...] }`. `classifyAnswer` is unchanged; run.js checks the blocked list after classifying.
- Redemption does not count: no streak, no daily result overwrite, no leaderboard. It has its own small results:
  "Redemption: reached The Tunnels, 3★", shown beside the daily result, and share text with the title
  `Detour #3 redemption`.
- Results screen of the daily run: **do not reveal** the other top-three answers or the "would have been safe" answers
  while redemption is still available. Show them only after redemption is played or declined ("Skip redemption").
  The answer the player hit stays visible (it is blocked anyway).
- Storage: `getRedemption(runNumber)`, `saveRedemption(runNumber, summary)`, `declineRedemption(runNumber)`.

### Yesterday's run

- "Play yesterday's run" on the start, results and already-played screens and on the home page. Uses the previous
  schedule set (`dayIndex - 1`, wrapping). On run #1 it is labelled "Warm-up run" and uses the last set.
- Once per day, does not count, its own results and share (`Detour #2, played a day late`).
- `play.html?mode=yesterday`, redemption is `play.html?mode=redemption`.
- Storage: `getYesterday(runNumber)`, `saveYesterday(runNumber, summary)` keyed by today's run number.

### First-visit tour

Replaced by the opening in Update 11.

## Update 7: More roads and six game modes (2026-12-27)

- The home screen has one big button (today's run) and, after a first run, one smaller one: "More roads" (`/roads`).
  Every other way to play is a sign on that page. `js/game/modes.js` lists them, `js/ui/scenes.js` draws the previews.
- Six modes, free for everyone as they come out (see Update 10). None touches the daily
  score or streak. Only stars from the same run are ever at risk.
- Rules live in `server/modes.js`; the browser never learns the sat nav's lie or the trap before it matters.
  `js/ui/games.js` has the wording and flow of each mode.

| Mode | Rule | Ends when |
| --- | --- | --- |
| Take the Exit | Pick one of four words. 1, then 2, then 3 are top three. Safe roads pay 1, 2, 3... stars. Leave or drive on after each. | You leave, pick a bad road, or pass all ten |
| Lying Sat Nav | It suggests an answer each question. One suggestion, somewhere from question 4 to 8, is a top-three answer. Trusting it safely earns a star. | Ten questions |
| Same Road | Two players secretly pick from the same six words, two of them top three. | Three crashes |
| Don't Look Back | One clock for the whole run. Safe answers win back less time each question; a crash costs 1.5 seconds. | The truck catches you |
| Set the Trap | A friend traps one safe word before each question. | The word is said, or ten questions |
| Flat Tyre | One more letter can't be typed each question. A, E and T are gone by question six. Every question keeps at least four safe answers. | Eight questions |

### The modes on the road (2026-12-27)

Each mode is played on its own close-up 3D road, not in panels over the city. The question, the answer box and the timer
are the only things laid over it.

- `js/drive/` is loaded only when a mode opens. `stage.js` is the road, your car, the camera and the traffic; `traffic.js`
  is what an answer does to the road; `cockpit.js`, `fork.js`, `mate.js` and `truck.js` are shared pieces. Each mode has one
  director: `flat.js`, `exit.js`, `satnav.js`, `same.js`, `mirror.js`, `trap.js`. `js/ui/drive.js` connects them to the page.
- The rules are still in `server/modes.js`. Without WebGL a mode falls back to its plain screen.
- Signs in the world are real buttons (`tapSigns`), so they work with a keyboard and a screen reader. Reduced motion shows
  what happened without the driving, and never plays the jumpscare.
- Phones get the game's own keys (`js/ui/keys.js`), because the phone's keyboard hides the road.
- `node scripts/playtest.mjs <folder>` makes the test version: the whole game and its server in one page, with a free/supporter switch and no
  accounts needed. The AI word check is off in it. Its answers can be read by anyone who has the page, so keep it private.

## Update 8: a crash can add an answer (2026-12-27)

- The written lists are only a start. A word on no list still crashes, but an AI then checks it. If it fits the question,
  it's safe for everyone who is asked that question afterwards: "beef" on pizza gets in, "chairs" never does.
- The player who crashed can't use the word again on that same question. It counts from the next time it's asked.
- Added answers are back alleys: safe, no star. They're never used by the sat nav, the four roads or "nearly" lists.
- Another name for a safe answer ("jambon" for ham) joins that answer. Anything close to a top-three answer is refused.
- "No, I'll try something else" under "Did you mean…?" also puts the word forward, at no cost to the player.
- The check runs after the reply, so nobody waits. Each word is checked once per question, with a daily limit.
- `server/learned.js` holds the rules and has the last word; `server/judge.js` only asks the AI for an opinion.

## Update 9: real scores and names on the leaderboard (2026-12-28)

- `migrations/0003` adds daily scores, answer counts, first thoughts and plates. `server/scores.js` reads them,
  `server/plates.js` guards the names, `js/ui/scores.js` draws them.
- "You beat X%" and "How you compare" are real once 50 players have finished a day. Odds on rare answers are real once a
  question has 200 answers. Before that they're estimates and say so.
- A score is counted by a database trigger in the same step that ends the run, so nobody is counted twice.
- Answers are added up at night, once a day is over everywhere. Only daily runs count, not redemptions or other modes.
- The leaderboard shows the ten best of the day among players who added their name. Ranks count everyone.
- Nobody is on it unless they ask. Under-13s need a parent to tick a box. It's the player's word, not proof of age.
- Three reports hide a name, and nobody can put it back up for 30 days. No accounts means a private window gives another
  go at the daily run, so never offer prizes for the leaderboard.
- First thoughts: during a run people avoid the obvious answer, so the real top three can only come from asking outside it.
  It asks about questions at least three days away that this player hasn't met.
- Release dates are not in the database. The pages and the server both need them, so they stay in `js/game/releases.js`.
- Runs are kept for 30 days, down from 13 months.

## Update 10: Free modes, one a week (2026-12-28, replaces who gets what in Update 7)

`js/game/releases.js` decides who can play what, for the server and the pages. Every date counts from `launchDate` in `js/site.js`.

| | Everyone | Supporters (£4.99 once) |
| --- | --- | --- |
| Launch | Daily game, Flat Tyre, 10 fixed questions of Don't Look Back | All of Don't Look Back |
| Week 2 | Take the Exit | Lying Sat Nav |
| Week 3 | Lying Sat Nav | Same Road |
| Week 4 | Same Road | Set the Trap |
| Week 5 | Set the Trap | A new mode, not made yet |

- Supporters also get no ads, 3 extra daily tries instead of 1 (the score doesn't change), a pink car, a heart on their plate,
  Rush Hour, Beyond the City and older daily games.
- Don't Look Back has no date for becoming free. Set `SUPPORTER_MODE.freeWeek` to give it one.
- "Support the game" is a donation link. It only shows once `TIP_URL` is set.
- The home page opens in two halves: today's game, and the newest mode with a countdown to the next.
- No buy button on the losing screen, and no countdown on anything that costs money.

## Update 11: words on the road, an opening and a colour for each part (2026-12-28)

- Every game, the daily one included, is now played on the 3D road (`js/drive/daily.js`). The old city is gone. What you
  type is painted across the road as you type it, and the result is a full-width sign.
- `js/drive/intro.js` is the opening: five shots, about 17 seconds, no captions, always with a Skip button. It plays once
  for someone new, and again from How to play (`/?intro=1`). Practice then teaches the rules by playing. With reduced
  motion it's still pictures, and only plays if asked for.
- `js/drive/home.js` is the road behind the home page. Each section has its own camera and sky.
- Colours come from road signs. Each mode has a `sign` and `ink` colour in `js/game/modes.js`; pages and sections set
  `--th` (sign), `--th-ink` (lettering) and `--ground` (the dark shade behind). `.roadsign` is the big heading and
  `.btn--sign` its button. Green and red are kept for safe and top 3 answers, so no section uses them as a theme.
- Paid things are marked only by a small pink heart or padlock in a corner.

## Update 12: the results page

Asked for on 28 December 2026: the top answers and stats after a game "really not good enough", with animations. `js/ui/results.js` and `css/results.css`.

- The score fills the top of the page. Under it, a road of 100 cars (each is 1% of players) and yours drives past the ones you beat while the number counts. It stays marked as estimated until there are enough real players.
- One board replaces the "what caught you" and "your answers" lists. The top answers turn over letter by letter, number 1 last. Tap any numbered question to see its top answers and what you said. While an extra try is open the letters stay face down, and the server doesn't send them.
- "Your games" shows games, streaks, average and how often you've had each score, from this browser. It's also in the stats box in the top bar.
- Everyone's scores is a chart of queues of cars, here and on the home page.
- With reduced motion everything is simply there. Only sounds already approved are used.
- The colours come from the answers, so the page works with any theme.

## Update 13: back to the blue night look, and the tour returns

Asked for on 28 December 2026. Divine didn't like the look from Update 11 and prefers the one in the V2 videos, so that is the look to keep.

- The road, car, skies and lighting are back as they were: blue night city, boxy yellow car, blue question signs, and answers typed in a box, not painted on the road. The verdict is the green or red sign over the traffic.
- Kept, because they were asked for separately: the opening, a colour for each part, the small paid accent and the results page. Section colours are now an edge, a heading sign and a button on dark blue, not whole panels.
- The old tour is back as the tutorial (`js/ui/tour.js`). It follows the opening on a first visit, has a Skip button, and can be replayed from How to play (`/?tour=1`). It drives through its own city in `js/world/`, which only loads when the tutorial plays. With reduced motion the opening is skipped and the tutorial still plays.

## Update 14: the slow climb and the odds climb

Approved on 28 December 2026. `js/drive/moments.js`. Every other answer stays quick, so these two feel special.

- Top 10 answers: a board with your answer on it counts up from #10, slower and louder each time. It stops at its place. At #4 the traffic is solid, and it could still go either way: the cars shuffle over and leave a gap, or it ticks once more to #3 and you crash.
- Rare answers: the road lifts off the bridge while the odds run up ("1 in 10" to, say, "1 in 370"), then puts you down past the traffic. They're called secret roads again everywhere on screen.
- Places 4 to 10 are our best guess, from the order each list is written in. The server sends a place only for the top 10. The sign says "est." except for the top 3 and "Just outside top 3".
- Only sounds already in the game are used. With reduced motion the sign just says the place or the odds.

## Update 15: the website theme (2026-12-28)

- The dark night city is behind every page. No flat colour backgrounds. Soft colour is only a small accent: a mode's name or a small heading.
- The logo's shapes set the rest: Rubik for headings and buttons, rounded panels, orange pill buttons, yellow for you, stars and the timer. Colours and shapes are in `css/tokens.css`.
- Fewer things on screen. The top bar has the logo, Streak, How to play and Settings. A question shows its number, your stars and mute.
- `js/ui/typing.js`: letters drop in as you type. The logo's eyes sit on the box only in Lying Sat Nav and Set the Trap. They follow the typing and never react to whether an answer is good.
- `js/ui/road.js`: a finished game draws its road. Closer to the top 3 bends harder, a secret road is white, and a top 3 answer is the red sign at the end. Each weekday has its own soft colour. "Share your road" sends a picture with no answers in it.
- `/roads` is "Game modes": one card per mode over the road.

## The version for friends

`node scripts/build.mjs && node scripts/playtest.mjs <folder> --friends` makes a version that GitHub Pages can host with no server. Everything is unlocked and nothing is for sale. The server code runs in each player's own browser, so scores stay on that device and there's no leaderboard. The answers are in the page, so it's only for a few friends.

## Update 16: pages that move like the road does (28 December 2026)

- One dark glass bar on every page: Daily game, Game modes and Premium, with a yellow road line that fills in as you scroll. On a phone the links tuck away on the way down and come back on the way up. Premium isn't shown while you're playing.
- `js/ui/travel.js` moves anything marked `data-come` in from the side, from down the road or word by word, and lets big headings fly past at the top. It runs on every page. With reduced motion nothing moves.
- `css/glass.css` is the panels: dark glass, a lit edge and a pool of street light that follows the scroll or the mouse.
- `js/ui/deck.js` is the home page's Game modes: the cards come up the road one at a time. The game modes page turns its cards in depth as you swipe.
- The supporter page is called Premium on screen (`paidPage` in js/site.js) and has the pink car on the real 3D road.
- The road's first colours are now set straight away. Before, a page that wasn't at the top faded in from white.

## Update 17: the new opening (28 December 2026)

- About 42 seconds, with Skip on screen. The tutorial still follows it. Shots are in `js/drive/intro.js`, the screen around them in `js/ui/intro.js`.
- Story: every night the city asks a question. Everyone gives the same answer, so everyone takes the same road, and it's been jammed for years. One driver, only ever seen as the logo's two eyes, says something else and gets off the road.
- It waits for a tap on Start the first time, because browsers don't allow sound before one. Every spoken line is also on screen.
- Voices are MP3s in `audio/`, made with Kokoro (Apache 2.0, free for commercial use) and mixed for this. Without them the opening still plays, silently.
- People who have asked their device for less motion go straight to the tutorial.

## Update 18: Premium worth buying (29 December 2026)

Agreed by Divine on 29 December. The friends' version doesn't have any of this.

- Free players get 5 games a day in all the game modes together (`freeModeGames` in js/site.js, 0 for no limit). The daily game and
  extra daily tries never count. The server counts them (`modeGames` in server/runs.js). The limit starts by itself once Premium is
  really on sale with live payments (`modeLimit` in server/shop.js); `MODE_LIMIT=yes` tries it with a test shop.
- When the games run out, the results only say so. The Premium link is on the game modes page, never on the losing screen.
- The pink car is now a supercar (js/drive/supercar.js). Flames come out on right answers and when you leave the city.
- Your garage (js/game/garage.js, js/ui/garage.js): paint, glow, flames, and an engine sound switch. Anyone can try the colours on
  the Premium page.
- The engine (js/ui/engine.js) is made in the browser, with no sound files. It uses `scream`, the high one Divine chose; `deep` is
  the other one.
- Premium names are gold on the leaderboard, and the band on the number plate is gold instead of pink.

Later that evening, from Divine: the opening's Start button stays still and the city behind it moves with the mouse. The daily game
and Endless allow 15, 15, 15, 15, 14, 14, 14, 13, 13, 12 seconds (it was 15 down to 10).

## Update 19: where the ads go (30 December 2026)

- One ad on the results page, after the answers (or your road and the leaderboard) and before the next buttons, in the daily game,
  Endless and every mode. 250px tall on a phone, 90px on a computer. If no ad comes, the space closes.
- One full-screen break after every third game that isn't the daily one, once Google approves H5 Games Ads.
- No ads on the home page, Premium, the game modes page, during a question, or for Premium players. Nothing loads from Google
  until the player says yes. Every ad is tagged `data-tag-for-age-treatment="1"` (child).
- After "Yes, show ads" the ad waits 1.2 seconds, so a second tap can't land on it.
