/** Prefix an internal path with the configured base path. */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** True when `path` is the current page or one of its ancestors. */
export function isActive(current: string, path: string): boolean {
  const strip = (p: string) => p.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '').replace(/\/$/, '') || '/';
  const c = strip(current);
  const p = strip(url(path));
  return p === '/' ? c === '/' : c === p || c.startsWith(p + '/');
}
