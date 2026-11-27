-- A generated 65-question mock test: a fixed list of PYQ question ids, in paper order.
CREATE TABLE mock_tests (
  id          VARCHAR(40)  NOT NULL PRIMARY KEY,         -- "mock_" + 32 hex chars
  branchId    VARCHAR(32)  NOT NULL,
  questionIds JSON         NOT NULL,                     -- ordered question ids, position = question number - 1
  createdAt   DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY ix_mock_branch (branchId, createdAt),
  CONSTRAINT fk_mock_branch FOREIGN KEY (branchId) REFERENCES branches (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
