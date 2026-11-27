-- Mock tests carry a title and a short description of how they were built (type mix, repeated concepts, subject marks).
ALTER TABLE mock_tests
  ADD COLUMN title    VARCHAR(80) NULL AFTER branchId,
  ADD COLUMN analysis JSON        NULL AFTER questionIds;

-- Pattern analysis of a branch's published PYQs: question types, marks split, repeated concepts, subject / topic marks.
CREATE TABLE pyq_analysis (
  branchId  VARCHAR(32)  NOT NULL PRIMARY KEY,
  data      JSON         NOT NULL,
  updatedAt DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_pyq_analysis_branch FOREIGN KEY (branchId) REFERENCES branches (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
