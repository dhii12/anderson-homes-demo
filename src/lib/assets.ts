/**
 * Resolves a public asset path cleanly under both root (`/`) and subpath deployments
 * such as GitHub Pages (`/anderson-homes-demo/`).
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}
