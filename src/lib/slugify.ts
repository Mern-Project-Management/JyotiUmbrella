export const RESERVED_SLUGS = new Set([
  "products",
  "about",
  "about-us",
  "contact",
  "contact-us",
  "api",
  "admin",
  "dashboard",
  "login",
  "blogs",
  "brands",
  "manufacturing",
  "corporate-solutions",
  "customize-umbrella",
  "india-presence",
]);

export function slugify(input: string): string {
  return String(input || "")
    .normalize("NFKD")
    .replace(/[™®©]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.toLowerCase());
}
