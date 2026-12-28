export const NAV_LINKS = [
  { href: '/', label: 'Główna' },
  { href: '/kategorie', label: 'Kategorie' },
  { href: '/przepisy', label: 'Wszystkie przepisy' },
];

// With build.format 'file', built pages report paths such as /przepisy.html
// and /index.html, while links and the sitemap leave out .html.
export function pagePath(pathname: string): string {
  return pathname.replace(/(\/index)?\.html$/, '') || '/';
}

export function isActive(pathname: string, href: string): boolean {
  const path = pagePath(pathname);
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
}
