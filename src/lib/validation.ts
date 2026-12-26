import { magazinePricingConfig } from "@/data/pricing";
import type { OrderState } from "./order-types";

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isPastDate(isoDate: string): boolean {
  if (!isoDate) return false;
  return isoDate < getTodayIsoDate();
}

export function validateStep(state: OrderState, step: number): ValidationResult {
  const errors: Record<string, string> = {};

  switch (step) {
    case 1: {
      if (!state.occasion) {
        errors.occasion = "Please choose an occasion to continue.";
      }
      break;
    }
    case 2: {
      if (!state.designType) {
        errors.designType = "Please choose a template or fully custom design.";
      } else if (state.designType === "template" && !state.templateId) {
        errors.templateId = "Please select one of the templates for your occasion.";
      }
      break;
    }
    case 3: {
      const { minInnerSides, maxInnerSides, innerSidesStep } = magazinePricingConfig;
      if (
        state.innerSides < minInnerSides ||
        state.innerSides > maxInnerSides ||
        (state.innerSides - minInnerSides) % innerSidesStep !== 0
      ) {
        errors.innerSides = `Please select between ${minInnerSides} and ${maxInnerSides} inner sides in steps of ${innerSidesStep}.`;
      }
      break;
    }
    case 4: {
      if (!state.details.name.trim()) {
        errors.name = "Please enter your name.";
      }
      if (!state.details.neededBy.trim()) {
        errors.neededBy = "Please choose the date you need the magazine by.";
      } else if (isPastDate(state.details.neededBy)) {
        errors.neededBy = "Date needed by cannot be in the past.";
      }
      if (!state.details.cityAndPin.trim()) {
        errors.cityAndPin = "Please enter your delivery city and PIN code.";
      }
      break;
    }
    case 5: {
      if (!state.agreedToTerms) {
        errors.agreedToTerms = "Please agree to the order terms before continuing.";
      }
      break;
    }
    default:
      break;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
