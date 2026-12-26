import { magazinePricingConfig } from "@/data/pricing";
import type { OrderState } from "./order-types";

const STORAGE_KEY = "bandhan_frames_order_v1";

export function generateOrderReference(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 2; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TBF-${month}${day}${suffix}`;
}

export function createInitialOrderState(): OrderState {
  return {
    productType: magazinePricingConfig.productType,
    flowMode: "standard",
    step: 1,
    occasion: null,
    designType: null,
    templateId: null,
    customIdea: "",
    innerSides: magazinePricingConfig.defaultInnerSides,
    collectionSlug: null,
    collectionName: null,
    recipientFor: null,
    selectedPageNumbers: [],
    coverFrontPage: null,
    coverBackPage: null,
    details: {
      name: "",
      neededBy: "",
      cityAndPin: "",
      note: "",
    },
    agreedToTerms: false,
    referenceCode: generateOrderReference(),
  };
}

export function loadOrderState(): OrderState {
  if (typeof window === "undefined") {
    return createInitialOrderState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialOrderState();
    }
    const parsed = JSON.parse(raw) as Partial<OrderState>;
    const base = createInitialOrderState();
    return {
      ...base,
      ...parsed,
      selectedPageNumbers: Array.isArray(parsed.selectedPageNumbers)
        ? parsed.selectedPageNumbers
        : [],
      details: {
        ...base.details,
        ...(parsed.details ?? {}),
      },
      referenceCode: parsed.referenceCode || base.referenceCode,
    };
  } catch {
    return createInitialOrderState();
  }
}

export function saveOrderState(state: OrderState): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function clearOrderState(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
