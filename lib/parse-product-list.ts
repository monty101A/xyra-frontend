/** Normalize product list payloads (array vs { products | items | results }). */
export function parseProductListResponse(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  if (data !== null && typeof data === "object") {
    const o = data as Record<string, unknown>;
    const list = o.products ?? o.items ?? o.results ?? [];
    return Array.isArray(list) ? list : [];
  }
  return [];
}
