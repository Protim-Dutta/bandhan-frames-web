import { occasions } from "@/data/occasions";
import type { OrderState } from "./order-types";
import { getPagesFromSides, getTemplatePrice } from "./pricing";

/**
 * Groups consecutive ascending page numbers into ranges like "1-6, 9, 12-15"
 * while preserving the customer's chosen order.
 */
export function groupConsecutivePages(pages: number[]): string {
  if (pages.length === 0) return "";
  const ranges: string[] = [];
  let start = pages[0];
  let prev = pages[0];

  for (let i = 1; i < pages.length; i += 1) {
    const curr = pages[i];
    if (curr === prev + 1) {
      prev = curr;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = curr;
      prev = curr;
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
  return ranges.join(", ");
}

export function buildWhatsAppMessage(state: OrderState): string {
  const pages = getPagesFromSides(state.innerSides);
  const innerSidesLine = `${state.innerSides} (${pages} pages) + covers`;

  if (state.flowMode === "collection") {
    const recipientLabel =
      state.recipientFor === "girl"
        ? "Girl"
        : state.recipientFor === "boy"
          ? "Boy"
          : "";

    const price = getTemplatePrice(state.innerSides);
    const priceLine = price.isFixed ? price.formatted : "To be confirmed";

    const coversParts: string[] = [];
    if (state.coverFrontPage) coversParts.push(`Front ${state.coverFrontPage}`);
    if (state.coverBackPage) coversParts.push(`Back ${state.coverBackPage}`);
    const coversLine = coversParts.join(", ");

    const rawPagesList = state.selectedPageNumbers.join(", ");

    const buildLines = (pagesListStr: string) => {
      const lines: Array<[string, string]> = [
        ["Ref", state.referenceCode.trim()],
        ["Collection", state.collectionName ?? "Love & Anniversary"],
        ["For", recipientLabel],
        ["Pages (in order)", pagesListStr],
        ["Covers", coversLine],
        ["Inner sides", innerSidesLine],
        ["Price", priceLine],
        ["Needed by", state.details.neededBy.trim()],
        ["Name", state.details.name.trim()],
        ["City & PIN", state.details.cityAndPin.trim()],
        ["Note", state.details.note.trim()],
      ];

      return [
        "Hi The Bandhan Frames! I'd like to order a magazine.",
        ...lines
          .filter(([, value]) => value.length > 0)
          .map(([label, value]) => `${label}: ${value}`),
      ].join("\n");
    };

    const fullMessage = buildLines(rawPagesList);
    if (fullMessage.length > 1450) {
      return buildLines(groupConsecutivePages(state.selectedPageNumbers));
    }
    return fullMessage;
  }

  // Standard order builder flow
  const occasionName =
    occasions.find((item) => item.id === state.occasion)?.name ?? "";

  let designLine = "";
  if (state.designType === "template") {
    designLine = state.templateId ? `Template ${state.templateId}` : "Template";
  } else if (state.designType === "custom") {
    designLine = state.customIdea.trim()
      ? `Fully custom (${state.customIdea.trim()})`
      : "Fully custom";
  }

  let priceLine = "To be confirmed";
  if (state.designType === "template") {
    const price = getTemplatePrice(state.innerSides);
    priceLine = price.isFixed ? price.formatted : "To be confirmed";
  }

  const lines: Array<[string, string]> = [
    ["Ref", state.referenceCode.trim()],
    ["Occasion", occasionName],
    ["Design", designLine],
    ["Inner sides", innerSidesLine],
    ["Price", priceLine],
    ["Needed by", state.details.neededBy.trim()],
    ["Name", state.details.name.trim()],
    ["City & PIN", state.details.cityAndPin.trim()],
    ["Note", state.details.note.trim()],
  ];

  const bodyLines = lines
    .filter(([, value]) => value.length > 0)
    .map(([label, value]) => `${label}: ${value}`);

  return [
    "Hi The Bandhan Frames! I'd like to order a magazine.",
    ...bodyLines,
  ].join("\n");
}
