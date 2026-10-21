-- A GATE paper is held either once (FULL) or in two shifts with different questions:
-- morning (forenoon) and afternoon. Replaces the numeric `session`.

ALTER TABLE papers ADD COLUMN shift ENUM('FULL', 'MORNING', 'AFTERNOON') NOT NULL DEFAULT 'FULL' AFTER year;

-- Years that already had two sets become morning (set 1) and afternoon (set 2).
UPDATE papers p
  JOIN (SELECT branchId, year FROM papers GROUP BY branchId, year HAVING COUNT(*) > 1) multi
    ON multi.branchId = p.branchId AND multi.year = p.year
   SET p.shift = IF(p.session = 1, 'MORNING', 'AFTERNOON');

ALTER TABLE papers
  DROP INDEX uq_papers_branch_year_session,
  DROP COLUMN session,
  ADD UNIQUE KEY uq_papers_branch_year_shift (branchId, year, shift);
