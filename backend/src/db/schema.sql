-- =============================================
--  SnetchCode PostgreSQL Schema
--  Run: psql -U postgres -d snetchcode -f schema.sql
-- =============================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- for fuzzy search

-- ── Users ──
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(100)  NOT NULL,
  email         VARCHAR(255)  UNIQUE NOT NULL,
  password_hash VARCHAR(255)  NOT NULL,
  avatar_url    VARCHAR(500),
  rating        INTEGER       DEFAULT 1500,
  bio           TEXT,
  github_url    VARCHAR(300),
  is_admin      BOOLEAN       DEFAULT FALSE,
  created_at    TIMESTAMPTZ   DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ── Problems ──
CREATE TABLE IF NOT EXISTS problems (
  id              SERIAL        PRIMARY KEY,
  title           VARCHAR(300)  NOT NULL,
  slug            VARCHAR(300)  UNIQUE NOT NULL,
  description     TEXT          NOT NULL,
  difficulty      VARCHAR(10)   CHECK(difficulty IN ('easy','medium','hard')) NOT NULL,
  tags            TEXT[]        DEFAULT '{}',
  constraints     TEXT,
  time_limit_ms   INTEGER       DEFAULT 1000,
  memory_limit_mb INTEGER       DEFAULT 256,
  acceptance_rate DECIMAL(5,2)  DEFAULT 0,
  total_accepted  INTEGER       DEFAULT 0,
  total_submissions INTEGER     DEFAULT 0,
  is_active       BOOLEAN       DEFAULT TRUE,
  created_by      UUID          REFERENCES users(id),
  created_at      TIMESTAMPTZ   DEFAULT NOW(),
  updated_at      TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_problems_difficulty ON problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_problems_tags       ON problems USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_problems_title      ON problems USING GIN(title gin_trgm_ops);

-- ── Test Cases ──
CREATE TABLE IF NOT EXISTS test_cases (
  id              UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  problem_id      INTEGER       NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
  input           TEXT          NOT NULL,
  expected_output TEXT          NOT NULL,
  is_sample       BOOLEAN       DEFAULT FALSE,  -- sample = visible to user
  explanation     TEXT,
  order_index     INTEGER       DEFAULT 0,
  created_at      TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_test_cases_problem ON test_cases(problem_id, is_sample);

-- ── Problem Hints ──
CREATE TABLE IF NOT EXISTS problem_hints (
  id          UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  problem_id  INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
  hint_order  INTEGER NOT NULL,
  content     TEXT    NOT NULL
);

-- ── Problem Starter Code ──
CREATE TABLE IF NOT EXISTS starter_code (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  problem_id  INTEGER     NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
  language    VARCHAR(20) NOT NULL,
  code        TEXT        NOT NULL,
  UNIQUE(problem_id, language)
);

-- ── Submissions ──
CREATE TABLE IF NOT EXISTS submissions (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  problem_id  INTEGER     NOT NULL REFERENCES problems(id),
  code        TEXT        NOT NULL,
  language    VARCHAR(20) NOT NULL,
  status      VARCHAR(20) CHECK(status IN ('accepted','wrong','tle','mle','re','ce','pending')) NOT NULL,
  runtime_ms  INTEGER,
  memory_mb   DECIMAL(8,2),
  error_msg   TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_user     ON submissions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_problem  ON submissions(problem_id);
CREATE INDEX IF NOT EXISTS idx_submissions_status   ON submissions(status);

-- ── User Solved Problems ──
CREATE TABLE IF NOT EXISTS user_solved (
  user_id    UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  problem_id INTEGER NOT NULL REFERENCES problems(id),
  solved_at  TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, problem_id)
);

-- ── Contests ──
CREATE TABLE IF NOT EXISTS contests (
  id            UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(200) NOT NULL,
  description   TEXT,
  start_time    TIMESTAMPTZ NOT NULL,
  end_time      TIMESTAMPTZ NOT NULL,
  is_rated      BOOLEAN     DEFAULT TRUE,
  is_public     BOOLEAN     DEFAULT TRUE,
  created_by    UUID        REFERENCES users(id),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── Contest Problems ──
CREATE TABLE IF NOT EXISTS contest_problems (
  contest_id  UUID    NOT NULL REFERENCES contests(id) ON DELETE CASCADE,
  problem_id  INTEGER NOT NULL REFERENCES problems(id),
  points      INTEGER DEFAULT 100,
  order_index INTEGER DEFAULT 0,
  PRIMARY KEY (contest_id, problem_id)
);

-- ── Contest Registrations ──
CREATE TABLE IF NOT EXISTS contest_registrations (
  contest_id  UUID NOT NULL REFERENCES contests(id) ON DELETE CASCADE,
  user_id     UUID NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (contest_id, user_id)
);

-- ── Contest Submissions ──
CREATE TABLE IF NOT EXISTS contest_submissions (
  id            UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  contest_id    UUID    NOT NULL REFERENCES contests(id),
  submission_id UUID    NOT NULL REFERENCES submissions(id),
  user_id       UUID    NOT NULL REFERENCES users(id),
  problem_id    INTEGER NOT NULL REFERENCES problems(id),
  points_awarded INTEGER DEFAULT 0,
  submitted_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Chat History (S.N.E.T.C.H) ──
CREATE TABLE IF NOT EXISTS chat_history (
  id          UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  thread_id   VARCHAR(100) NOT NULL,
  role        VARCHAR(20)  CHECK(role IN ('user','assistant','system')) NOT NULL,
  content     TEXT    NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_history_user ON chat_history(user_id, thread_id, created_at);

-- ── Views ──
CREATE OR REPLACE VIEW leaderboard_view AS
SELECT
  u.id,
  u.name,
  u.rating,
  COUNT(DISTINCT us.problem_id) AS solved,
  COUNT(DISTINCT us.problem_id) * 100 AS score,
  RANK() OVER (ORDER BY COUNT(DISTINCT us.problem_id) DESC) AS rank
FROM users u
LEFT JOIN user_solved us ON u.id = us.user_id
GROUP BY u.id, u.name, u.rating;

-- ── Seed: Sample Problems ──
INSERT INTO problems (title, slug, description, difficulty, tags, constraints, time_limit_ms, memory_limit_mb, acceptance_rate) VALUES
('Two Sum',
 'two-sum',
 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
 'easy',
 ARRAY['Array','Hash Map'],
 '2 <= nums.length <= 10^4, -10^9 <= nums[i] <= 10^9',
 1000, 256, 49.5),

('Add Two Numbers',
 'add-two-numbers',
 'You are given two non-empty linked lists representing two non-negative integers.',
 'medium',
 ARRAY['Linked List','Math'],
 '1 <= node count <= 100, 0 <= Node.val <= 9',
 1000, 256, 41.2),

('Longest Substring Without Repeating Characters',
 'longest-substring-without-repeating-characters',
 'Given a string s, find the length of the longest substring without repeating characters.',
 'medium',
 ARRAY['Sliding Window','String','Hash Map'],
 '0 <= s.length <= 5 * 10^4',
 1000, 256, 34.0)
ON CONFLICT (slug) DO NOTHING;

-- ── Seed: Sample Test Cases ──
INSERT INTO test_cases (problem_id, input, expected_output, is_sample, explanation) VALUES
(1, '2 7 11 15\n9', '[0,1]', TRUE, 'nums[0] + nums[1] = 9'),
(1, '3 2 4\n6',     '[1,2]', TRUE, 'nums[1] + nums[2] = 6'),
(1, '3 3\n6',       '[0,1]', TRUE, 'nums[0] + nums[1] = 6'),
(1, '1 2 3 4\n7',   '[2,3]', FALSE, NULL),
(1, '0 4 3 0\n0',   '[0,3]', FALSE, NULL)
ON CONFLICT DO NOTHING;
