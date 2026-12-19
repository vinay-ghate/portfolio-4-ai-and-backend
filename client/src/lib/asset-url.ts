/** Prefix a public asset path with the site's base path (e.g. the GitHub Pages subfolder). */
export const assetUrl = (p: string) =>
  `${(import.meta.env.BASE_URL || "/").replace(/\/$/, "")}/${p.replace(/^\//, "")}`;
