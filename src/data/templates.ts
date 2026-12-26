import type { MagazineTemplate } from "@/lib/order-types";

/**
 * To activate a real template:
 * 1. Place the preview image inside /public/templates/ (e.g. /templates/bd-01.jpg)
 * 2. Set `comingSoon: false` and add `imageSrc: "/templates/bd-01.jpg"`
 */
export const templates: MagazineTemplate[] = [
  // Birthday
  {
    id: "BD-01",
    productType: "magazine",
    occasion: "birthday",
    title: "The Milestone Edit",
    subtitle: "Clean serif headlines with generous photo spreads",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#9C3F23", "#3A2018"],
  },
  {
    id: "BD-02",
    productType: "magazine",
    occasion: "birthday",
    title: "Warm Polaroid Journal",
    subtitle: "Soft cream margins with caption-led memories",
    comingSoon: true,
    palettePreview: ["#E3D8CC", "#9C3F23", "#E8C4BC"],
  },
  {
    id: "BD-03",
    productType: "magazine",
    occasion: "birthday",
    title: "Sunlit Birthday Issue",
    subtitle: "Editorial cover & heartfelt note pages",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#E8C4BC", "#3A2018"],
  },

  // Anniversary
  {
    id: "AN-01",
    productType: "magazine",
    occasion: "anniversary",
    title: "Chapters Together",
    subtitle: "Timeline spreads for milestones & trips",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#9C3F23", "#3A2018"],
  },
  {
    id: "AN-02",
    productType: "magazine",
    occasion: "anniversary",
    title: "The Heirloom Cover",
    subtitle: "Minimalist typography with full-bleed portraits",
    comingSoon: true,
    palettePreview: ["#E3D8CC", "#3A2018", "#9C3F23"],
  },
  {
    id: "AN-03",
    productType: "magazine",
    occasion: "anniversary",
    title: "Letters & Keepsakes",
    subtitle: "Paired photo and long-form letter layouts",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#E8C4BC", "#9C3F23"],
  },

  // Love
  {
    id: "LV-01",
    productType: "magazine",
    occasion: "love",
    title: "Soft Blush Edition",
    subtitle: "Romantic editorial pacing with quiet whitespace",
    comingSoon: true,
    palettePreview: ["#E8C4BC", "#FAF6F1", "#3A2018"],
  },
  {
    id: "LV-02",
    productType: "magazine",
    occasion: "love",
    title: "Our Little Moments",
    subtitle: "Intimate snapshots paired with short notes",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#9C3F23", "#E3D8CC"],
  },
  {
    id: "LV-03",
    productType: "magazine",
    occasion: "love",
    title: "The Love Letter Issue",
    subtitle: "Classic magazine cover & poetic spreads",
    comingSoon: true,
    palettePreview: ["#E3D8CC", "#9C3F23", "#3A2018"],
  },

  // Gift
  {
    id: "GF-01",
    productType: "magazine",
    occasion: "gift",
    title: "The Tribute Issue",
    subtitle: "Group wishes, highlights & shared stories",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#3A2018", "#9C3F23"],
  },
  {
    id: "GF-02",
    productType: "magazine",
    occasion: "gift",
    title: "Classic Keepsake",
    subtitle: "Versatile layout for friends & family",
    comingSoon: true,
    palettePreview: ["#E3D8CC", "#9C3F23", "#E8C4BC"],
  },
  {
    id: "GF-03",
    productType: "magazine",
    occasion: "gift",
    title: "Golden Hour Digest",
    subtitle: "Warm editorial frames & dedication page",
    comingSoon: true,
    palettePreview: ["#FAF6F1", "#E8C4BC", "#3A2018"],
  },
];
