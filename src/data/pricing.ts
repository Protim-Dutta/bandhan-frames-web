import type { ProductType } from "@/lib/order-types";

export const magazinePricingConfig = {
  productType: "magazine" as ProductType,
  minInnerSides: 4,
  maxInnerSides: 28,
  innerSidesStep: 2,
  coverSides: 2, // Front + back cover (max 30 sides total)
  defaultInnerSides: 8,
  /**
   * Keyed strictly by inner sides (template orders only).
   * Unlisted counts display "Price confirmed on WhatsApp".
   */
  templatePricesByInnerSides: {
    4: 299,
    8: 499,
    12: 899,
    20: 1299,
  } as Record<number, number>,
  currencySymbol: "₹",
  unlistedPriceLabel: "Price confirmed on WhatsApp",
  deliveryExtraNote: "Delivery charges extra",
  templateRevisionNote: "Includes 1 revision",
  customDesignNotice:
    "Custom designs are billed separately. Pricing and revisions will be discussed with our team on WhatsApp.",
} as const;
