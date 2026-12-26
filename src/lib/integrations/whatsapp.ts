import { siteConfig } from "@/data/site";

export function normalizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = siteConfig.integrations.whatsappNumber
): string | null {
  const digits = normalizeWhatsAppNumber(phoneNumber);
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
