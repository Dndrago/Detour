-- Real scores, real odds and plates on the leaderboard. Release dates stay in js/game/releases.js, which the pages need too.

-- 1. Runs, rebuilt. The fixed list of mode names goes (server/modes.js already checks them), so a new weekly mode
--    doesn't need the table rebuilt again. `score` is new: how a finished daily run ranks, from rankScore().
CREATE TABLE runs_next (
  id           TEXT PRIMARY KEY,
  device_id    TEXT NOT NULL CHECK (length(device_id) = 32),
  mode         TEXT NOT NULL CHECK (length(mode) BETWEEN 2 AND 20),
  -- Daily run number (Take the Exit too: its free go is daily), or the Beyond the City set number. 0 for the rest.
  run_number   INTEGER NOT NULL CHECK (run_number >= 0),
  -- 1, 2, 3... for modes with several goes. For endless and the game modes, the run's place in this device's runs.
  attempt      INTEGER NOT NULL CHECK (attempt >= 1),
  variant      TEXT NOT NULL DEFAULT 'normal' CHECK (variant IN ('normal', 'calm', 'rush')),
  question_ids TEXT NOT NULL CHECK (json_valid(question_ids)),
  state        TEXT NOT NULL CHECK (json_valid(state)),
  status       TEXT NOT NULL CHECK (status IN ('playing', 'gridlocked', 'outoffuel', 'escaped', 'cleared', 'banked')),
  -- What a game mode has to remember between questions, such as the sat nav's lie. Players never see it raw.
  -- A daily run keeps {"thought": 1} here once its player has answered the quick question on the results.
  extra        TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(extra)),
  -- When the current question was shown (ms). NULL between questions.
  asked_at     INTEGER,
  -- 1 once "Did you mean…?" has paused the clock on this question.
  pause_used   INTEGER NOT NULL DEFAULT 0 CHECK (pause_used IN (0, 1)),
  -- 1 once the player chose to see the answers, which ends their redemption chances.
  revealed     INTEGER NOT NULL DEFAULT 0 CHECK (revealed IN (0, 1)),
  version      INTEGER NOT NULL DEFAULT 1,
  created_at   INTEGER NOT NULL,
  ended_at     INTEGER,
  -- Set when a daily run ends. NULL for every other kind of run.
  score        INTEGER CHECK (score >= 0),
  CHECK ((status = 'playing') = (ended_at IS NULL)),
  CHECK (score IS NULL OR (mode = 'daily' AND ended_at IS NOT NULL)),
  UNIQUE (device_id, mode, run_number, attempt)
);
INSERT INTO runs_next (id, device_id, mode, run_number, attempt, variant, question_ids, state, status, extra, asked_at, pause_used, revealed, version, created_at, ended_at)
  SELECT id, device_id, mode, run_number, attempt, variant, question_ids, state, status, extra, asked_at, pause_used, revealed, version, created_at, ended_at FROM runs;
DROP TABLE runs;
ALTER TABLE runs_next RENAME TO runs;
CREATE INDEX runs_by_age ON runs (created_at);
CREATE INDEX runs_by_day ON runs (run_number, score) WHERE mode = 'daily';

-- 2. Daily scores: how many players got each score. No link to a player.
CREATE TABLE day_scores (
  run_number INTEGER NOT NULL CHECK (run_number >= 1),
  score      INTEGER NOT NULL CHECK (score >= 0),
  players    INTEGER NOT NULL CHECK (players >= 1),
  PRIMARY KEY (run_number, score)
) WITHOUT ROWID;

-- Counted in the same step that ends the run, so a double tap or a retry can never count somebody twice.
CREATE TRIGGER count_day_score AFTER UPDATE OF score ON runs
WHEN OLD.score IS NULL AND NEW.score IS NOT NULL
BEGIN
  INSERT INTO day_scores (run_number, score, players) VALUES (NEW.run_number, NEW.score, 1)
    ON CONFLICT (run_number, score) DO UPDATE SET players = players + 1;
END;

-- 3. Answer counts: how many players gave each answer on a daily run. Added up at night, once per day's run.
CREATE TABLE answer_counts (
  question_id TEXT NOT NULL,
  answer      TEXT NOT NULL,
  players     INTEGER NOT NULL CHECK (players >= 1),
  PRIMARY KEY (question_id, answer)
) WITHOUT ROWID;
CREATE TABLE counted_days (
  run_number INTEGER PRIMARY KEY,
  counted_at INTEGER NOT NULL
);

-- 4. First thoughts: what people say before they know the top three are banned. This is where the real top three
--    comes from, because players avoid the obvious answers during a run.
CREATE TABLE first_thoughts (
  question_id TEXT NOT NULL,
  answer      TEXT NOT NULL,
  players     INTEGER NOT NULL CHECK (players >= 1),
  PRIMARY KEY (question_id, answer)
) WITHOUT ROWID;

-- 5. Plates on the leaderboard. A row exists only while its player wants to be shown.
CREATE TABLE plates (
  device_id  TEXT PRIMARY KEY CHECK (length(device_id) = 32),
  plate      TEXT NOT NULL CHECK (length(plate) BETWEEN 3 AND 12),
  -- The plate in lower case, so Mush_1 and MUSH_1 can't both exist.
  plate_key  TEXT NOT NULL UNIQUE CHECK (plate_key = lower(plate)),
  -- shown; hidden: reported by enough players; checked: the owner looked at it and it's fine, whatever the reports say.
  status     TEXT NOT NULL DEFAULT 'shown' CHECK (status IN ('shown', 'hidden', 'checked')),
  -- When the player, or a parent if they're under 13, agreed to show it.
  agreed_at  INTEGER NOT NULL
) WITHOUT ROWID;
-- One row per player per reported name. Kept by name, so nobody can put a reported name straight back up.
CREATE TABLE plate_reports (
  plate_key  TEXT NOT NULL,
  device_id  TEXT NOT NULL CHECK (length(device_id) = 32),
  created_at INTEGER NOT NULL,
  PRIMARY KEY (plate_key, device_id)
) WITHOUT ROWID;
CREATE INDEX plate_reports_by_age ON plate_reports (created_at);
