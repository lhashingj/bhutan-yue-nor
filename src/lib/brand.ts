/**
 * Every logo file the site uses, in one place.
 *
 * The Yue Nor logo, approved by the owner. To swap it later, replace the
 * files in /public/brand (and the generated icons in /src/app: favicon.ico,
 * icon.png, apple-icon.png), or point these paths at the new files.
 * Do not recolour or redraw the artwork.
 */
export const LOGO = {
  /** Round mark without lettering: header, favicon, apple icon. */
  icon: "/brand/yue-nor-logo-icon.svg",
  /** Full round badge with "Yue Nor Tours and Travel": footer. */
  badge: "/brand/yue-nor-logo-badge.svg",
  /** Badge variants for sections with a plain light or dark background. */
  onLight: "/brand/yue-nor-logo-light-background.svg",
  onDark: "/brand/yue-nor-logo-dark-background.svg",
} as const;
