/**
 * External links open in a new tab (see AGENTS.md). Shared by components and
 * the Markdown plugin, so both follow the same rule.
 */
const SITE_HOST = 'ricardo.dev';

/** An http(s) URL on another site. Relative, `mailto:` and ricardo.dev links are internal. */
export function isExternal(href: string | undefined): boolean {
  if (!href || !/^https?:\/\//i.test(href)) return false;
  const host = new URL(href).hostname;
  return host !== SITE_HOST && !host.endsWith(`.${SITE_HOST}`);
}

/** The `rel` tokens for an external link, keeping any the caller already has (e.g. `me`). */
export function externalRel(existing: string[] = []): string[] {
  return [...new Set([...existing, 'noopener', 'noreferrer'])];
}

/** Attributes to spread onto an `<a>`: a new tab for external links, nothing for internal ones. */
export function linkAttrs(href: string | undefined, rel: string[] = []) {
  if (!isExternal(href)) return rel.length > 0 ? { rel: rel.join(' ') } : {};
  return { target: '_blank', rel: externalRel(rel).join(' ') };
}
