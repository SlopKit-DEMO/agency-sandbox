/** Turn a title into a URL slug: lowercase, ASCII letters and digits, single dashes. */
export function slugify(title, { maxLength } = {}) {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return maxLength == null ? slug : truncate(slug, maxLength);
}

/** Cut the finished slug to at most `maxLength` characters, preferring a dash boundary. */
function truncate(slug, maxLength) {
  if (slug.length <= maxLength) return slug;
  const cut = slug.slice(0, maxLength);
  const lastDash = cut.lastIndexOf("-");
  return lastDash === -1 ? cut : cut.slice(0, lastDash);
}
