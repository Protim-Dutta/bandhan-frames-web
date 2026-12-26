import { magazinePricingConfig } from "@/data/pricing";
import type { DesignType } from "./order-types";

export function clampInnerSides(sides: number): number {
  const { minInnerSides, maxInnerSides, innerSidesStep } = magazinePricingConfig;
  const clamped = Math.max(minInnerSides, Math.min(maxInnerSides, sides));
  const steps = Math.round((clamped - minInnerSides) / innerSidesStep);
  return minInnerSides + steps * innerSidesStep;
}

export function getPagesFromSides(innerSides: number): number {
  return innerSides / 2;
}

export function getTotalSidesWithCovers(innerSides: number): number {
  return innerSides + magazinePricingConfig.coverSides;
}

export function getTemplatePrice(innerSides: number): {
  amount: number | null;
  formatted: string;
  isFixed: boolean;
} {
  const price = magazinePricingConfig.templatePricesByInnerSides[innerSides];
  if (typeof price === "number") {
    return {
      amount: price,
      formatted: `${magazinePricingConfig.currencySymbol}${price}`,
      isFixed: true,
    };
  }
  return {
    amount: null,
    formatted: magazinePricingConfig.unlistedPriceLabel,
    isFixed: false,
  };
}

export function getOrderPriceDisplay(
  designType: DesignType | null,
  innerSides: number
): {
  label: string;
  subtext: string;
  isFixed: boolean;
  showPrice: boolean;
} {
  if (designType === "custom") {
    return {
      label: "",
      subtext: "",
      isFixed: false,
      showPrice: false,
    };
  }

  const templatePrice = getTemplatePrice(innerSides);
  return {
    label: templatePrice.formatted,
    subtext: magazinePricingConfig.deliveryExtraNote,
    isFixed: templatePrice.isFixed,
    showPrice: true,
  };
}
