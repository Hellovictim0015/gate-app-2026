/** Public address of the website; used for canonical links, the sitemap and structured data. */
export const SITE_URL = "https://gatex.techbytex.in";

/** The public pages, in sitemap order: [path, priority]. Branch pages are added by the sitemap itself. */
export const SITE_PAGES: [string, number][] = [
  ["/", 1],
  ["/papers", 0.9],
  ["/gate-2027-prep", 0.9],
  ["/about", 0.5],
  ["/contact", 0.5],
  ["/privacy-policy", 0.3],
  ["/terms", 0.3],
  ["/refund-policy", 0.3],
  ["/shipping-policy", 0.3],
  ["/delete-account", 0.3],
];
