import { siteConfig } from "@/data/site";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function isMetaPixelEnabled(): boolean {
  return siteConfig.integrations.metaPixelId.trim().length > 0;
}

function trackCustom(
  eventName: string,
  params?: Record<string, string | number>
): void {
  if (typeof window === "undefined" || !isMetaPixelEnabled()) {
    return;
  }
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, params ?? {});
  }
}

export function trackBuilderStart(): void {
  trackCustom("OrderBuilderStart", { productType: "magazine" });
}

export function trackBuilderStep(
  stepNumber: number,
  stepName: string,
  meta?: Record<string, string | number>
): void {
  trackCustom("OrderBuilderStep", {
    step: stepNumber,
    stepName,
    ...(meta ?? {}),
  });
}

export function trackCollectionView(collectionName: string): void {
  trackCustom("collection_view", { collectionName });
}

export function trackPageAdded(pageNumber: number, totalSelected: number): void {
  trackCustom("page_added", { pageNumber, totalSelected });
}

export function trackContinueClicked(sidesCount: number): void {
  trackCustom("continue_clicked", { sidesCount });
}

export function trackWhatsAppClick(meta?: {
  occasion?: string | null;
  designType?: string | null;
  innerSides?: number;
  collectionName?: string | null;
}): void {
  trackCustom("whatsapp_clicked", {
    occasion: meta?.occasion ?? "unspecified",
    designType: meta?.designType ?? "unspecified",
    innerSides: meta?.innerSides ?? 0,
    ...(meta?.collectionName ? { collectionName: meta.collectionName } : {}),
  });
}
