/**
 * Navigation constants.
 * Used by Navbar, MobileMenu, and Footer components.
 */

export interface NavItem {
  label: string;
  href: string;
  /** External link — opens in new tab */
  external?: boolean;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'RSS', href: '/rss.xml', external: true },
];
