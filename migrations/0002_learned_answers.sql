-- Words that crashed because no list had them, and what the AI check made of each one.
-- One row per word per question, so a word is only ever paid for once. Not linked to a player or a device.
CREATE TABLE learned_answers (
  question_id TEXT NOT NULL,
  -- The word as the matcher sees it: lower case, no punctuation.
  word        TEXT NOT NULL CHECK (length(word) BETWEEN 2 AND 40),
  typed       TEXT NOT NULL CHECK (length(typed) <= 40),
  -- waiting: not checked yet. new: a good answer of its own. same: another name for an answer we have. no: doesn't fit.
  status      TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'new', 'same', 'no')),
  -- new: how to write it on a sign. same: the answer it stands for.
  answer      TEXT,
  created_at  INTEGER NOT NULL,
  -- When the AI was last asked, which also counts towards the daily limit.
  tried_at    INTEGER,
  decided_at  INTEGER,
  PRIMARY KEY (question_id, word),
  CHECK ((status IN ('new', 'same')) = (answer IS NOT NULL)),
  CHECK ((status = 'waiting') = (decided_at IS NULL))
);
CREATE INDEX learned_by_try ON learned_answers (tried_at);
CREATE INDEX learned_by_status ON learned_answers (status, created_at);
