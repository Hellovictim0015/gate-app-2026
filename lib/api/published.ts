import "server-only";
import { db } from "@/lib/db";
import { notFound } from "./http";

// What the app may see: published papers on active branches, published topics in published courses.

export async function getPublishedPaper(id: string) {
  const paper = await db.paper.findFirst({
    where: { id, isPublished: true, branch: { isActive: true } },
    include: { branch: true },
  });
  if (!paper) throw notFound("Paper");
  return paper;
}

export async function getPublishedTopic(id: string) {
  const topic = await db.topic.findFirst({
    where: { id, isPublished: true, subject: { section: { course: { isPublished: true } } } },
    include: { subject: true },
  });
  if (!topic) throw notFound("Topic");
  return topic;
}

export async function getActiveBranch(code: string) {
  const branch = await db.branch.findFirst({ where: { code: code.toUpperCase(), isActive: true } });
  if (!branch) throw notFound("Branch");
  return branch;
}
