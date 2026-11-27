-- Full mock tests are saved like paper attempts: kind MOCK, linked to the mock and with a readable title.
ALTER TABLE attempts MODIFY kind ENUM('PAPER','PRACTICE','MOCK') NOT NULL;

ALTER TABLE attempts
  ADD COLUMN mockTestId VARCHAR(40)  NULL AFTER paperId,
  ADD COLUMN title      VARCHAR(120) NULL AFTER topicId,
  ADD KEY ix_attempts_mock (mockTestId),
  ADD CONSTRAINT fk_attempts_mock FOREIGN KEY (mockTestId) REFERENCES mock_tests (id) ON DELETE SET NULL;
