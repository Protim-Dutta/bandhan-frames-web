import type { Occasion } from "@/lib/order-types";

export const occasions: Occasion[] = [
  {
    id: "birthday",
    productType: "magazine",
    name: "Birthday",
    tagline: "Milestones, inside jokes & wishes in print",
    description:
      "Celebrate a favourite person with an editorial issue dedicated to their story, candid snapshots, and notes from the people who know them best.",
    accentLabel: "Issue 01 · Birthday",
  },
  {
    id: "anniversary",
    productType: "magazine",
    name: "Anniversary",
    tagline: "Years together, bound like a keepsake",
    description:
      "Turn your shared chapters, travel memories, and handwritten letters into a glossy keepsake made to revisit on every anniversary.",
    accentLabel: "Issue 02 · Anniversary",
  },
  {
    id: "love",
    productType: "magazine",
    name: "Love",
    tagline: "A romantic edition written for two",
    description:
      "An intimate, thoughtful gift for partners — blending favourite photographs, little moments, and words you want them to keep forever.",
    accentLabel: "Issue 03 · Love",
  },
  {
    id: "gift",
    productType: "magazine",
    name: "Gift",
    tagline: "For friendships, farewells & heartfelt surprises",
    description:
      "A meaningful printed tribute for a best friend, sibling, bride-to-be, or colleague — curated around the memories you share.",
    accentLabel: "Issue 04 · Gift",
  },
];
