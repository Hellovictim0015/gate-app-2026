/**
 * Creates the database (DB_NAME) if needed and applies db/migrations/*.sql in name order, once each.
 *   npm run db:migrate
 * The app does the same on its first query, so running this by hand is optional.
 */
import "dotenv/config";
import { dbConfig, migrate } from "../db/setup";

const config = dbConfig();
migrate(config)
  .then((applied) => {
    for (const f of applied) console.log(`✓ applied ${f}`);
    console.log(applied.length ? `Database ${config.database} is up to date (${applied.length} applied).` : `Database ${config.database} is already up to date.`);
  })
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  });
