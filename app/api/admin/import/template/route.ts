import Papa from "papaparse";
import { getAdmin } from "@/lib/auth/admin";
import { PRACTICE_COLUMNS, PRACTICE_SAMPLES, QUESTION_COLUMNS, QUESTION_SAMPLES } from "@/lib/admin/import-templates";

// GET /api/admin/import/template?kind=questions|practice&format=csv|json
export async function GET(req: Request) {
  if (!(await getAdmin())) return new Response("Sign in required", { status: 401 });
  const url = new URL(req.url);
  const kind = url.searchParams.get("kind") === "practice" ? "practice" : "questions";
  const format = url.searchParams.get("format") === "json" ? "json" : "csv";

  const columns = kind === "practice" ? PRACTICE_COLUMNS : QUESTION_COLUMNS;
  const rows = kind === "practice" ? PRACTICE_SAMPLES : QUESTION_SAMPLES;
  const filename = `prashn-${kind}-template.${format}`;

  const body =
    format === "csv"
      ? // BOM so Excel opens UTF-8 (₹, −, “ ”) correctly.
        "﻿" + Papa.unparse({ fields: [...columns], data: rows.map((r) => columns.map((c) => r[c as keyof typeof r])) })
      : JSON.stringify(
          rows.map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== ""))),
          null,
          2,
        );

  return new Response(body, {
    headers: {
      "Content-Type": format === "csv" ? "text/csv; charset=utf-8" : "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
