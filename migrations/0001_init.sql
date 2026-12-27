-- One row per run a device plays. The server owns the clock and the answers.
CREATE TABLE runs (
  id           TEXT PRIMARY KEY,
  device_id    TEXT NOT NULL CHECK (length(device_id) = 32),
  mode         TEXT NOT NULL CHECK (mode IN ('daily', 'redemption', 'past', 'endless', 'beyond', 'exit', 'satnav', 'same', 'mirror', 'trap', 'flat')),
  -- Daily run number (Take the Exit too: its free go is daily), or the Beyond the City set number. 0 for the rest.
  run_number   INTEGER NOT NULL CHECK (run_number >= 0),
  -- 1, 2, 3... for modes with several goes. For endless and the game modes, the run's place in this device's runs.
  attempt      INTEGER NOT NULL CHECK (attempt >= 1),
  variant      TEXT NOT NULL DEFAULT 'normal' CHECK (variant IN ('normal', 'calm', 'rush')),
  question_ids TEXT NOT NULL CHECK (json_valid(question_ids)),
  state        TEXT NOT NULL CHECK (json_valid(state)),
  status       TEXT NOT NULL CHECK (status IN ('playing', 'gridlocked', 'outoffuel', 'escaped', 'cleared', 'banked')),
  -- What a game mode has to remember between questions, such as the sat nav's lie. Players never see it raw.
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
  CHECK ((status = 'playing') = (ended_at IS NULL)),
  UNIQUE (device_id, mode, run_number, attempt)
);
CREATE INDEX runs_by_age ON runs (created_at);

-- One row per checkout. The code only works once the payment is confirmed.
CREATE TABLE purchases (
  id                TEXT PRIMARY KEY,
  code              TEXT NOT NULL UNIQUE CHECK (length(code) = 12),
  status            TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'refunded', 'disputed')),
  device_id         TEXT NOT NULL CHECK (length(device_id) = 32),
  amount            INTEGER NOT NULL CHECK (amount > 0),
  currency          TEXT NOT NULL,
  stripe_session_id TEXT UNIQUE,
  checkout_url      TEXT,
  payment_intent    TEXT UNIQUE,
  created_at        INTEGER NOT NULL,
  paid_at           INTEGER,
  closed_at         INTEGER,
  CHECK (status = 'pending' OR status = 'refunded' OR paid_at IS NOT NULL)
);
CREATE INDEX purchases_by_device ON purchases (device_id, status, created_at);
CREATE INDEX purchases_by_age ON purchases (status, created_at);

-- Devices a paid code is switched on for.
CREATE TABLE purchase_devices (
  purchase_id TEXT NOT NULL REFERENCES purchases (id) ON DELETE CASCADE,
  device_id   TEXT NOT NULL CHECK (length(device_id) = 32),
  linked_at   INTEGER NOT NULL,
  PRIMARY KEY (purchase_id, device_id)
) WITHOUT ROWID;
CREATE INDEX purchase_devices_by_device ON purchase_devices (device_id);
