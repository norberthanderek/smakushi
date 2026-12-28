export const NAV_LINKS = [
  { href: '/', label: 'Główna' },
  { href: '/kategorie', label: 'Kategorie' },
  { href: '/przepisy', label: 'Wszystkie przepisy' },
];

export function isActive(pathname: string, href: string): boolean {
  // Built pages report paths such as /index.html with build.format 'file'.
  const path = pathname.replace(/(\/index)?\.html$/, '') || '/';
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
}
