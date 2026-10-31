-- PYQ options can be figures (e.g. four graphs to choose from). One image URL per option, aligned with `options`
-- (null where that option has no figure); the whole column is NULL when no option has one.

ALTER TABLE questions ADD COLUMN optionImages JSON NULL AFTER options;
