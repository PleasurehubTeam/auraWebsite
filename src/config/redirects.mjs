export const NEW_SITE_ORIGIN = "https://erosvibe.app";

/**
 * Legacy Aura website (realaura.ai) -> ErosVibe website (erosvibe.app)
 * HTTP 301 permanent redirects.
 *
 * Rules are evaluated in order (first match wins), so specific subpage rules
 * MUST appear before the root and catch-all fallback rules.
 *
 * Target URLs use trailing slashes to match ErosVibe's canonical Astro routing
 * (`trailingSlash: "always"`) and avoid an extra redirect hop.
 */
export const legacyRedirects = [
  // APP detail & download page -> Download & APK page
  {
    source: "/app",
    destination: `${NEW_SITE_ORIGIN}/download/`,
    statusCode: 301,
  },
  {
    source: "/app/:path*",
    destination: `${NEW_SITE_ORIGIN}/download/`,
    statusCode: 301,
  },

  // Privacy Policy (website + WebView/iframe embed) -> Privacy Policy
  {
    source: "/privacy-policy",
    destination: `${NEW_SITE_ORIGIN}/privacy/`,
    statusCode: 301,
  },
  {
    source: "/privacy-policy/embed",
    destination: `${NEW_SITE_ORIGIN}/privacy/`,
    statusCode: 301,
  },
  {
    source: "/privacy-policy/:path*",
    destination: `${NEW_SITE_ORIGIN}/privacy/`,
    statusCode: 301,
  },

  // User Agreement (website + WebView/iframe embed) -> Terms of Service
  {
    source: "/user-agreement",
    destination: `${NEW_SITE_ORIGIN}/terms/`,
    statusCode: 301,
  },
  {
    source: "/user-agreement/embed",
    destination: `${NEW_SITE_ORIGIN}/terms/`,
    statusCode: 301,
  },
  {
    source: "/user-agreement/:path*",
    destination: `${NEW_SITE_ORIGIN}/terms/`,
    statusCode: 301,
  },

  // Account Deletion (App Store / Google Play compliance URL) -> Delete Account
  {
    source: "/delete-account",
    destination: `${NEW_SITE_ORIGIN}/delete-account/`,
    statusCode: 301,
  },
  {
    source: "/delete-account/:path*",
    destination: `${NEW_SITE_ORIGIN}/delete-account/`,
    statusCode: 301,
  },

  // Community Guidelines (linked in legacy footer) -> Community Guidelines
  {
    source: "/community-guidelines",
    destination: `${NEW_SITE_ORIGIN}/community-guidelines/`,
    statusCode: 301,
  },
  {
    source: "/community-guidelines/:path*",
    destination: `${NEW_SITE_ORIGIN}/community-guidelines/`,
    statusCode: 301,
  },

  // Contact Us (linked in legacy footer) -> Help & Support
  {
    source: "/contact",
    destination: `${NEW_SITE_ORIGIN}/support/`,
    statusCode: 301,
  },
  {
    source: "/contact/:path*",
    destination: `${NEW_SITE_ORIGIN}/support/`,
    statusCode: 301,
  },

  // Frequently Questions / FAQ (linked in legacy footer) -> Guides & Handbook
  {
    source: "/faq",
    destination: `${NEW_SITE_ORIGIN}/guides/`,
    statusCode: 301,
  },
  {
    source: "/faq/:path*",
    destination: `${NEW_SITE_ORIGIN}/guides/`,
    statusCode: 301,
  },

  // Brand Story / About -> New homepage (no standalone About page on ErosVibe)
  {
    source: "/about",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },
  {
    source: "/about/:path*",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },

  // Explore Community -> New homepage
  {
    source: "/explore",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },
  {
    source: "/explore/:path*",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },

  // News Center (previously redirected to /) -> New homepage
  {
    source: "/news",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },
  {
    source: "/news/:path*",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },

  // Search engine crawlers
  {
    source: "/robots.txt",
    destination: `${NEW_SITE_ORIGIN}/robots.txt`,
    statusCode: 301,
  },

  // Homepage
  {
    source: "/",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },

  // Catch-all fallback for any other legacy or unknown path
  {
    source: "/:path*",
    destination: `${NEW_SITE_ORIGIN}/`,
    statusCode: 301,
  },
];
