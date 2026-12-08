/** Prefija la ruta con el base path de Astro (GitHub Pages). */
export function withBase(pathname: string, base = "/"): string {
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const hashIndex = pathname.indexOf("#");
  const hash = hashIndex >= 0 ? pathname.slice(hashIndex) : "";
  const pure = (hashIndex >= 0 ? pathname.slice(0, hashIndex) : pathname).replace(
    /^\/+|\/+$/g,
    "",
  );
  if (!pure) return `${normalizedBase}${hash}`;
  const isFile = /\.[a-z0-9]+$/i.test(pure);
  return `${normalizedBase}${pure}${isFile ? "" : "/"}${hash}`;
}

export function path(pathname = "/"): string {
  return withBase(pathname, import.meta.env.BASE_URL || "/");
}
