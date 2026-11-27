import "server-only";
import { z } from "zod";

/**
 * Offset pagination for list endpoints: `?page=1&limit=50`.
 * Every paged response carries `pageInfo: { page, limit, total, hasMore }` next to its normal list key.
 * Lists are bounded by `limit` (max 100), so one request never grows with the table.
 */
export const pagingQuery = (defaultLimit = 50) =>
  z.object({
    page: z.coerce.number().int().min(1).max(10_000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(defaultLimit),
  });

export type Paging = { page: number; limit: number };

export const offsetOf = ({ page, limit }: Paging) => (page - 1) * limit;

export function pageInfo({ page, limit }: Paging, total: number) {
  return { page, limit, total, hasMore: page * limit < total };
}

/** Slices an in-memory list (for lists already small enough to load whole, such as filtered course lists). */
export function paginate<T>(items: T[], paging: Paging) {
  const start = offsetOf(paging);
  return { items: items.slice(start, start + paging.limit), pageInfo: pageInfo(paging, items.length) };
}
