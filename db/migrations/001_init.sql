-- Prashn schema for MySQL 8 (InnoDB, utf8mb4).
-- Tables are snake_case; columns are camelCase so rows map straight onto the TypeScript types in lib/db-types.ts.
-- IDs are app-generated strings (lib/db.ts newId()).

-- ───────────── App users & auth ─────────────

CREATE TABLE branches (
  id        VARCHAR(32)  NOT NULL PRIMARY KEY,
  code      VARCHAR(8)   NOT NULL,
  name      VARCHAR(120) NOT NULL,
  `order`   INT          NOT NULL DEFAULT 0,
  isActive  TINYINT(1)   NOT NULL DEFAULT 1,
  UNIQUE KEY uq_branches_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE users (
  id               VARCHAR(32)  NOT NULL PRIMARY KEY,
  phone            VARCHAR(20)  NOT NULL,              -- +91XXXXXXXXXX
  name             VARCHAR(80)  NULL,
  selectedBranchId VARCHAR(32)  NULL,
  createdAt        DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt        DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_users_phone (phone),
  CONSTRAINT fk_users_branch FOREIGN KEY (selectedBranchId) REFERENCES branches (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE otp_requests (
  id         VARCHAR(32) NOT NULL PRIMARY KEY,
  phone      VARCHAR(20) NOT NULL,
  codeHash   CHAR(64)    NOT NULL,                      -- sha256(code:OTP_PEPPER); the code itself is never stored
  expiresAt  DATETIME(3) NOT NULL,                      -- createdAt + 10 min
  attempts   INT         NOT NULL DEFAULT 0,            -- wrong guesses; locked at 5
  consumedAt DATETIME(3) NULL,
  createdAt  DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY ix_otp_phone_created (phone, createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Admin panel accounts, separate from app users.
CREATE TABLE admin_users (
  id           VARCHAR(32)  NOT NULL PRIMARY KEY,
  email        VARCHAR(190) NOT NULL,
  name         VARCHAR(120) NOT NULL,
  passwordHash VARCHAR(100) NOT NULL,                   -- bcrypt
  createdAt    DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_admin_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ───────────── PYQ papers ─────────────

CREATE TABLE papers (
  id             VARCHAR(32) NOT NULL PRIMARY KEY,
  branchId       VARCHAR(32) NOT NULL,
  year           INT         NOT NULL,
  session        INT         NOT NULL DEFAULT 1,        -- some years have 2 sets (e.g. CS 2021)
  totalQuestions INT         NOT NULL DEFAULT 65,
  totalMarks     INT         NOT NULL DEFAULT 100,
  durationMin    INT         NOT NULL DEFAULT 180,
  isPublished    TINYINT(1)  NOT NULL DEFAULT 0,
  createdAt      DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt      DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_papers_branch_year_session (branchId, year, session),
  CONSTRAINT fk_papers_branch FOREIGN KEY (branchId) REFERENCES branches (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ───────────── Prep course tree ─────────────

CREATE TABLE courses (
  id          VARCHAR(32)  NOT NULL PRIMARY KEY,
  branchId    VARCHAR(32)  NOT NULL,
  examYear    INT          NOT NULL,
  title       VARCHAR(120) NOT NULL,
  isPublished TINYINT(1)   NOT NULL DEFAULT 0,
  createdAt   DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt   DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_courses_branch_year (branchId, examYear),
  CONSTRAINT fk_courses_branch FOREIGN KEY (branchId) REFERENCES branches (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE course_sections (
  id       VARCHAR(32)  NOT NULL PRIMARY KEY,
  courseId VARCHAR(32)  NOT NULL,
  name     VARCHAR(160) NOT NULL,
  `order`  INT          NOT NULL DEFAULT 0,
  KEY ix_sections_course (courseId, `order`),
  CONSTRAINT fk_sections_course FOREIGN KEY (courseId) REFERENCES courses (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE subjects (
  id        VARCHAR(32)  NOT NULL PRIMARY KEY,
  sectionId VARCHAR(32)  NOT NULL,
  name      VARCHAR(160) NOT NULL,
  `order`   INT          NOT NULL DEFAULT 0,
  KEY ix_subjects_section (sectionId, `order`),
  CONSTRAINT fk_subjects_section FOREIGN KEY (sectionId) REFERENCES course_sections (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE topics (
  id          VARCHAR(32)  NOT NULL PRIMARY KEY,
  subjectId   VARCHAR(32)  NOT NULL,
  name        VARCHAR(160) NOT NULL,
  `group`     VARCHAR(80)  NULL,                        -- sub-heading inside the subject
  `order`     INT          NOT NULL DEFAULT 0,
  isPublished TINYINT(1)   NOT NULL DEFAULT 0,
  createdAt   DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt   DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  KEY ix_topics_subject (subjectId, `order`),
  CONSTRAINT fk_topics_subject FOREIGN KEY (subjectId) REFERENCES subjects (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE questions (
  id             VARCHAR(32)            NOT NULL PRIMARY KEY,
  paperId        VARCHAR(32)            NOT NULL,
  number         INT                    NOT NULL,       -- 1–65
  section        ENUM('GA','CORE')      NOT NULL,
  type           ENUM('MCQ','MSQ','NAT') NOT NULL,
  marks          INT                    NOT NULL,       -- 1 | 2
  negativeMarks  DOUBLE                 NOT NULL DEFAULT 0,
  text           TEXT                   NOT NULL,
  imageUrl       VARCHAR(500)           NULL,
  options        JSON                   NOT NULL,       -- ["Frank","Secretive",...] in A, B, C, D order
  correctOptions JSON                   NOT NULL,       -- ["B"] or ["A","C"]; [] for NAT
  natMin         DOUBLE                 NULL,
  natMax         DOUBLE                 NULL,
  solution       TEXT                   NULL,
  topicId        VARCHAR(32)            NULL,
  createdAt      DATETIME(3)            NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt      DATETIME(3)            NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_questions_paper_number (paperId, number),
  KEY ix_questions_topic (topicId),
  CONSTRAINT fk_questions_paper FOREIGN KEY (paperId) REFERENCES papers (id) ON DELETE CASCADE,
  CONSTRAINT fk_questions_topic FOREIGN KEY (topicId) REFERENCES topics (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE lessons (
  id        VARCHAR(32) NOT NULL PRIMARY KEY,
  topicId   VARCHAR(32) NOT NULL,
  blocks    JSON        NOT NULL,                       -- validated by lib/validation/content.ts
  updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_lessons_topic (topicId),
  CONSTRAINT fk_lessons_topic FOREIGN KEY (topicId) REFERENCES topics (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE practice_mcqs (
  id            VARCHAR(32)                   NOT NULL PRIMARY KEY,
  topicId       VARCHAR(32)                   NOT NULL,
  difficulty    ENUM('EASY','MEDIUM','HARD')  NOT NULL,
  `order`       INT                           NOT NULL DEFAULT 0,
  text          TEXT                          NOT NULL,
  imageUrl      VARCHAR(500)                  NULL,
  options       JSON                          NOT NULL,
  correctOption CHAR(1)                       NOT NULL,
  explanation   TEXT                          NOT NULL,
  tag           VARCHAR(120)                  NULL,     -- concept label for "weak areas"
  createdAt     DATETIME(3)                   NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt     DATETIME(3)                   NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  KEY ix_mcqs_topic (topicId, difficulty, `order`),
  CONSTRAINT fk_mcqs_topic FOREIGN KEY (topicId) REFERENCES topics (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ───────────── Attempts & bookmarks ─────────────

-- PAPER: one row per full-paper submission. PRACTICE: one open row per (user, topic).
CREATE TABLE attempts (
  id           VARCHAR(32)                        NOT NULL PRIMARY KEY,
  userId       VARCHAR(32)                        NOT NULL,
  kind         ENUM('PAPER','PRACTICE')           NOT NULL,
  status       ENUM('IN_PROGRESS','SUBMITTED')    NOT NULL DEFAULT 'IN_PROGRESS',
  paperId      VARCHAR(32)                        NULL,
  topicId      VARCHAR(32)                        NULL,
  score        DOUBLE                             NOT NULL DEFAULT 0,
  maxScore     DOUBLE                             NOT NULL DEFAULT 0,
  correctCount INT                                NOT NULL DEFAULT 0,
  wrongCount   INT                                NOT NULL DEFAULT 0,
  skippedCount INT                                NOT NULL DEFAULT 0,
  timeTakenSec INT                                NOT NULL DEFAULT 0,
  startedAt    DATETIME(3)                        NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  submittedAt  DATETIME(3)                        NULL,
  KEY ix_attempts_user (userId, kind, startedAt),
  KEY ix_attempts_user_topic (userId, topicId),
  CONSTRAINT fk_attempts_user  FOREIGN KEY (userId)  REFERENCES users (id)  ON DELETE CASCADE,
  CONSTRAINT fk_attempts_paper FOREIGN KEY (paperId) REFERENCES papers (id) ON DELETE CASCADE,
  CONSTRAINT fk_attempts_topic FOREIGN KEY (topicId) REFERENCES topics (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE attempt_answers (
  id              VARCHAR(32) NOT NULL PRIMARY KEY,
  attemptId       VARCHAR(32) NOT NULL,
  questionId      VARCHAR(32) NULL,
  practiceMcqId   VARCHAR(32) NULL,
  selectedOptions JSON        NOT NULL,
  natValue        DOUBLE      NULL,
  isCorrect       TINYINT(1)  NULL,                     -- NULL = skipped
  marksAwarded    DOUBLE      NOT NULL DEFAULT 0,
  timeTakenSec    INT         NULL,
  answeredAt      DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_answers_attempt_question (attemptId, questionId),
  UNIQUE KEY uq_answers_attempt_mcq (attemptId, practiceMcqId),
  CONSTRAINT fk_answers_attempt  FOREIGN KEY (attemptId)     REFERENCES attempts (id)      ON DELETE CASCADE,
  CONSTRAINT fk_answers_question FOREIGN KEY (questionId)    REFERENCES questions (id)     ON DELETE CASCADE,
  CONSTRAINT fk_answers_mcq      FOREIGN KEY (practiceMcqId) REFERENCES practice_mcqs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE bookmarks (
  id            VARCHAR(32) NOT NULL PRIMARY KEY,
  userId        VARCHAR(32) NOT NULL,
  questionId    VARCHAR(32) NULL,
  practiceMcqId VARCHAR(32) NULL,
  createdAt     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_bookmarks_user_question (userId, questionId),
  UNIQUE KEY uq_bookmarks_user_mcq (userId, practiceMcqId),
  KEY ix_bookmarks_user_created (userId, createdAt),
  CONSTRAINT fk_bookmarks_user     FOREIGN KEY (userId)        REFERENCES users (id)         ON DELETE CASCADE,
  CONSTRAINT fk_bookmarks_question FOREIGN KEY (questionId)    REFERENCES questions (id)     ON DELETE CASCADE,
  CONSTRAINT fk_bookmarks_mcq      FOREIGN KEY (practiceMcqId) REFERENCES practice_mcqs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
