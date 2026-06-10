import type { BookInput } from "./types";

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateBookInput(body: unknown): BookInput | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;

  if (typeof b.title !== "string" || b.title.trim().length === 0) return null;
  if (typeof b.cover_url !== "string" || !isHttpUrl(b.cover_url.trim()))
    return null;
  if (typeof b.amazon_url !== "string" || !isHttpUrl(b.amazon_url.trim()))
    return null;
  if (b.status !== "read" && b.status !== "wishlist") return null;

  return {
    title: b.title.trim(),
    cover_url: b.cover_url.trim(),
    amazon_url: b.amazon_url.trim(),
    status: b.status,
    display_order:
      typeof b.display_order === "number" && Number.isFinite(b.display_order)
        ? b.display_order
        : 0,
  };
}
