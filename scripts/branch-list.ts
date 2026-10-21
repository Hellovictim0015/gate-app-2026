// GATE papers as branches, shared by `npm run db:branches` and the seed.
import { connect, newId } from "./script-db";

// The 30 GATE 2027 papers (gate2027.iitm.ac.in/exam_papers_and_syllabus), popular ones first.
// TF stays for its 2017–2026 papers: from 2027 Textile is a section of XE (XE9), not a paper.
export const BRANCHES: [code: string, name: string][] = [
  ["ME", "Mechanical Engineering"],
  ["CE", "Civil Engineering"],
  ["CS", "Computer Science & Information Technology"],
  ["EE", "Electrical Engineering"],
  ["EC", "Electronics & Communication Engineering"],
  ["CH", "Chemical Engineering"],
  ["IN", "Instrumentation Engineering"],
  ["PI", "Production & Industrial Engineering"],
  ["DA", "Data Science & Artificial Intelligence"],
  ["RA", "Robotics & Automation"],
  ["AE", "Aerospace Engineering"],
  ["BT", "Biotechnology"],
  ["MT", "Metallurgical Engineering"],
  ["XE", "Engineering Sciences"],
  ["PE", "Petroleum Engineering"],
  ["AG", "Agricultural Engineering"],
  ["AR", "Architecture & Planning"],
  ["BM", "Biomedical Engineering"],
  ["CY", "Chemistry"],
  ["ES", "Environmental Science & Engineering"],
  ["EY", "Ecology & Evolution"],
  ["GE", "Geomatics Engineering"],
  ["GG", "Geology & Geophysics"],
  ["MA", "Mathematics"],
  ["MN", "Mining Engineering"],
  ["NM", "Naval Architecture & Marine Engineering"],
  ["PH", "Physics"],
  ["ST", "Statistics"],
  ["XH", "Humanities & Social Sciences"],
  ["XL", "Life Sciences"],
  ["TF", "Textile Engineering & Fibre Science"],
];

/** Inserts missing branches; renames and reorders existing ones to the list above. */
export async function upsertBranches(pool: ReturnType<typeof connect>) {
  for (const [i, [code, name]] of BRANCHES.entries()) {
    await pool.query(
      "INSERT INTO branches (id, code, name, `order`) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), `order` = VALUES(`order`)",
      [newId(), code, name, i + 1],
    );
  }
}
