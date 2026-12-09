function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "ALJAZEER Studio",
  shortName: "ALJAZEER",
  url: resolveSiteUrl(),
  description:
    "ALJAZEER Studio is a digital product and web development studio creating high-performance websites, web applications and interactive digital experiences.",
  tagline: "We design and engineer digital experiences.",
  statement:
    "We combine design thinking, engineering and emerging web technology to build digital experiences that are clear, fast and memorable.",
  /** Public enquiry address. Left empty until a verified address exists; the UI hides it when null. */
  email: null as string | null,
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
