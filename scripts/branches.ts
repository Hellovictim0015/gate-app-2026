/**
 * Adds every GATE paper as a branch, or fixes the name and order of one that exists.
 *   npm run db:branches
 * Leaves papers, courses and each branch's Active/Hidden switch alone. Safe to run again.
 */
import { BRANCHES, upsertBranches } from "./branch-list";
import { connect } from "./script-db";

async function main() {
  const pool = connect();
  const count = async () => ((await pool.query("SELECT COUNT(*) AS n FROM branches"))[0] as { n: number }[])[0].n;
  const before = await count();
  await upsertBranches(pool);
  const added = (await count()) - before;
  console.log(`✓ ${BRANCHES.length} GATE papers: ${added} branches added, ${BRANCHES.length - added} updated`);
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
