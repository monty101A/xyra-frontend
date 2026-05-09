/**
 * Normalize product list payloads:
 * - bare array
 * - search pagination: `{ items: [...], total, skip, limit }` — prefers `items` when present
 * - envelopes: `{ products | results }`
 */
export function parseProductListResponse(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  if (data !== null && typeof data === "object") {
    const o = data as Record<string, unknown>;

    if (Array.isArray(o.items)) return o.items;

    if (Array.isArray(o.products)) return o.products;
    if (Array.isArray(o.results)) return o.results;

    return [];
  }
  return [];
}
