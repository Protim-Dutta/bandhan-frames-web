export const siteConfig = {
  brandName: "The Bandhan Frames",
  shortName: "Bandhan Frames",
  tagline: "Customised keepsake magazines crafted as gifts",
  productLine: "Glossy with a premium magazine feel",
  description:
    "Design a bespoke printed magazine gift for birthdays, anniversaries, love stories, and special occasions. Guided order builder with WhatsApp confirmation.",
  url: "https://thebandhanframes.com",
  ogImage: "/og-image.png",
  logo: "/logo.png",
  contact: {
    instagramHandle: "@thebandhanframes",
    instagramUrl: "https://www.instagram.com/thebandhanframes/",
    facebookName: "Bandhan Frames",
    facebookUrl: "https://www.facebook.com/search/top?q=Bandhan%20Frames",
    email: "bandhanframesofficial@gmail.com",
  },
  integrations: {
    /**
     * Add digits only with country code, e.g. "919876543210".
     * While empty, Step 6 displays the formatted message preview and a Copy button.
     */
    whatsappNumber: "",
    /**
     * Add your Meta Pixel ID to enable tracking.
     * While empty, Meta Pixel remains completely inactive.
     */
    metaPixelId: "",
  },
  featuredHero: {
    heading: "Gift Your Love a Story",
    subheading:
      "A glossy keepsake magazine of your anniversary, your love, your memories.",
    bannerLabel: "Valentine's special",
    /**
     * ISO date (YYYY-MM-DD). The "Valentine's special" banner hides automatically after this date.
     */
    featuredUntil: "2027-02-15",
    /**
     * Leave empty until you have a specific order-by note to display.
     */
    orderByNote: "",
    collectionSlug: "/collection/love-anniversary",
    collectionName: "Love & Anniversary",
  },
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/occasions", label: "Occasions" },
    { href: "/templates", label: "Templates" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/faq", label: "FAQ" },
    { href: "/policies", label: "Policies" },
  ],
} as const;
