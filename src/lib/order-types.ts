export type ProductType = "magazine";

export type OccasionId = "birthday" | "anniversary" | "love" | "gift";

export type DesignType = "template" | "custom";

export type OrderFlowMode = "standard" | "collection";

export type RecipientTarget = "girl" | "boy" | null;

export interface Occasion {
  id: OccasionId;
  productType: ProductType;
  name: string;
  tagline: string;
  description: string;
  accentLabel: string;
}

export interface MagazineTemplate {
  id: string;
  productType: ProductType;
  occasion: OccasionId;
  title: string;
  subtitle: string;
  comingSoon: boolean;
  imageSrc?: string;
  palettePreview: [string, string, string];
}

export interface CustomerDetails {
  name: string;
  neededBy: string; // YYYY-MM-DD
  cityAndPin: string;
  note: string;
}

export interface OrderState {
  productType: ProductType;
  flowMode: OrderFlowMode;
  step: number;
  occasion: OccasionId | null;
  designType: DesignType | null;
  templateId: string | null;
  customIdea: string;
  innerSides: number;
  // Collection-mode fields
  collectionSlug: string | null;
  collectionName: string | null;
  recipientFor: RecipientTarget;
  selectedPageNumbers: number[];
  coverFrontPage: number | null;
  coverBackPage: number | null;
  details: CustomerDetails;
  agreedToTerms: boolean;
  referenceCode: string;
}
