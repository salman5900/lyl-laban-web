/** Resolves public asset paths safely under Vite's configured `base` subpath (e.g. GitHub Pages). */
export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
