"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  Eye,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  loveAnniversaryMeta,
  loveAnniversaryPages,
  type CollectionPage,
} from "@/data/loveAnniversaryPages";
import { magazinePricingConfig } from "@/data/pricing";
import { siteConfig } from "@/data/site";
import type { OrderState, RecipientTarget } from "@/lib/order-types";
import {
  createInitialOrderState,
  loadOrderState,
  saveOrderState,
} from "@/lib/order-storage";
import { getOrderPriceDisplay, getPagesFromSides } from "@/lib/pricing";
import {
  trackCollectionView,
  trackContinueClicked,
  trackPageAdded,
} from "@/lib/integrations/meta-pixel";
import { PagePreviewModal } from "./PagePreviewModal";

export function LoveAnniversaryCollection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<OrderState>(() => createInitialOrderState());
  const [hydrated, setHydrated] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const trackedViewRef = useRef(false);

  const frontCovers = useMemo(
    () => loveAnniversaryPages.filter((p) => p.type === "cover-front"),
    []
  );
  const backCovers = useMemo(
    () => loveAnniversaryPages.filter((p) => p.type === "cover-back"),
    []
  );
  const innerPages = useMemo(
    () => loveAnniversaryPages.filter((p) => p.type === "inner"),
    []
  );

  // Hydrate from localStorage + ?for=girl|boy
  useEffect(() => {
    const saved = loadOrderState();
    const forParam = searchParams.get("for");
    const validFor: RecipientTarget =
      forParam === "girl" || forParam === "boy"
        ? forParam
        : saved.recipientFor ?? null;

    const defaultFront =
      saved.coverFrontPage ?? frontCovers[0]?.pageNumber ?? null;
    const defaultBack =
      saved.coverBackPage ?? backCovers[0]?.pageNumber ?? null;

    const nextState: OrderState = {
      ...saved,
      flowMode: "collection",
      occasion: "love",
      designType: "template",
      collectionSlug: "love-anniversary",
      collectionName: siteConfig.featuredHero.collectionName,
      recipientFor: validFor,
      coverFrontPage: defaultFront,
      coverBackPage: defaultBack,
    };

    queueMicrotask(() => {
      setOrder(nextState);
      setHydrated(true);
    });

    if (!trackedViewRef.current) {
      trackCollectionView(siteConfig.featuredHero.collectionName);
      trackedViewRef.current = true;
    }
  }, [searchParams, frontCovers, backCovers]);

  useEffect(() => {
    if (hydrated) {
      saveOrderState(order);
    }
  }, [order, hydrated]);

  const selectedCount = order.selectedPageNumbers.length;
  const { minInnerSides, maxInnerSides } = magazinePricingConfig;
  const isEven = selectedCount % 2 === 0;
  const isValidSelection =
    selectedCount >= minInnerSides &&
    selectedCount <= maxInnerSides &&
    isEven;

  const canAddMore = selectedCount < maxInnerSides;
  const priceDisplay = getOrderPriceDisplay("template", selectedCount);
  const pagesCount = getPagesFromSides(selectedCount);

  const validationHint = useMemo(() => {
    if (selectedCount === 0) {
      return `Pick at least ${minInnerSides} inner sides (even number) to continue.`;
    }
    if (selectedCount < minInnerSides) {
      return `Add ${minInnerSides - selectedCount} more ${
        minInnerSides - selectedCount === 1 ? "side" : "sides"
      } (minimum ${minInnerSides} inner sides).`;
    }
    if (!isEven) {
      return "You have an odd number of sides — add or remove 1 page to make it even.";
    }
    return null;
  }, [selectedCount, minInnerSides, isEven]);

  const isPageSelected = (pageNumber: number) =>
    order.selectedPageNumbers.includes(pageNumber) ||
    order.coverFrontPage === pageNumber ||
    order.coverBackPage === pageNumber;

  const handleTogglePage = (page: CollectionPage) => {
    if (page.type === "cover-front") {
      setOrder((prev) => ({ ...prev, coverFrontPage: page.pageNumber }));
      return;
    }
    if (page.type === "cover-back") {
      setOrder((prev) => ({ ...prev, coverBackPage: page.pageNumber }));
      return;
    }

    setOrder((prev) => {
      const exists = prev.selectedPageNumbers.includes(page.pageNumber);
      if (exists) {
        return {
          ...prev,
          selectedPageNumbers: prev.selectedPageNumbers.filter(
            (n) => n !== page.pageNumber
          ),
        };
      }
      if (prev.selectedPageNumbers.length >= maxInnerSides) {
        return prev;
      }
      const next = [...prev.selectedPageNumbers, page.pageNumber];
      trackPageAdded(page.pageNumber, next.length);
      return {
        ...prev,
        selectedPageNumbers: next,
      };
    });
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    setOrder((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.selectedPageNumbers.length) {
        return prev;
      }
      const next = [...prev.selectedPageNumbers];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, selectedPageNumbers: next };
    });
  };

  const handleContinue = () => {
    if (!isValidSelection) return;
    const nextState: OrderState = {
      ...order,
      flowMode: "collection",
      occasion: "love",
      designType: "template",
      innerSides: selectedCount,
      step: 4,
    };
    saveOrderState(nextState);
    trackContinueClicked(selectedCount);
    router.push("/order");
  };

  const handleCustomDesignLink = () => {
    const nextState: OrderState = {
      ...order,
      flowMode: "standard",
      occasion: "love",
      designType: "custom",
      templateId: null,
      step: 2,
    };
    saveOrderState(nextState);
    router.push("/order");
  };

  // Build spread pairs for the live open-magazine preview
  const chosenSpreads = useMemo(() => {
    const pairs: Array<[number, number | null]> = [];
    for (let i = 0; i < order.selectedPageNumbers.length; i += 2) {
      pairs.push([
        order.selectedPageNumbers[i],
        order.selectedPageNumbers[i + 1] ?? null,
      ]);
    }
    return pairs;
  }, [order.selectedPageNumbers]);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-32 pt-8 sm:px-6 sm:pt-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blush/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.featuredHero.collectionName}
            </span>
            {order.recipientFor && (
              <span className="rounded-full border border-cream bg-offwhite px-3 py-1 text-xs font-medium text-dark-brown">
                For: {order.recipientFor === "girl" ? "Girl" : "Boy"}
              </span>
            )}
          </div>
          <h1 className="font-editorial mt-3 text-3xl font-semibold text-dark-brown sm:text-5xl">
            Build your Love &amp; Anniversary issue
          </h1>
          <p className="mt-2 text-sm font-medium text-terracotta sm:text-base">
            Pick the pages you love. 2 sides = 1 page.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCustomDesignLink}
          className="self-start rounded-full border border-cream bg-offwhite px-4 py-2 text-xs font-medium text-dark-brown transition-colors hover:bg-cream/50"
        >
          Want something else? Fully custom design →
        </button>
      </div>

      {/* Covers Section (Separate from inner sides) */}
      <section
        aria-labelledby="covers-heading"
        className="mt-8 rounded-3xl border border-cream bg-offwhite p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="covers-heading"
              className="font-editorial text-2xl font-semibold text-dark-brown"
            >
              1. Choose Front &amp; Back Covers
            </h2>
            <p className="text-xs text-muted-brown">
              Covers add 2 sides (maximum {maxInnerSides + 2} sides in total).
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {/* Front covers */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-brown">
              Front Cover
            </p>
            <div className="grid grid-cols-2 gap-3">
              {frontCovers.map((cover) => {
                const selected = order.coverFrontPage === cover.pageNumber;
                return (
                  <button
                    key={cover.id}
                    type="button"
                    onClick={() => handleTogglePage(cover)}
                    aria-pressed={selected}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                      selected
                        ? "border-terracotta ring-2 ring-terracotta/25"
                        : "border-cream hover:border-terracotta/50"
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full bg-cream/30">
                      {loveAnniversaryMeta.hasGeneratedImages ? (
                        <Image
                          src={cover.thumbSrc}
                          alt={cover.label}
                          fill
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between p-3">
                          <span className="text-[10px] font-medium text-terracotta">
                            Front #{cover.pageNumber}
                          </span>
                          <p className="font-editorial text-sm font-semibold text-dark-brown">
                            {cover.label}
                          </p>
                        </div>
                      )}
                      {selected && (
                        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-terracotta text-offwhite">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Back covers */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-brown">
              Back Cover
            </p>
            <div className="grid grid-cols-2 gap-3">
              {backCovers.map((cover) => {
                const selected = order.coverBackPage === cover.pageNumber;
                return (
                  <button
                    key={cover.id}
                    type="button"
                    onClick={() => handleTogglePage(cover)}
                    aria-pressed={selected}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                      selected
                        ? "border-terracotta ring-2 ring-terracotta/25"
                        : "border-cream hover:border-terracotta/50"
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full bg-cream/30">
                      {loveAnniversaryMeta.hasGeneratedImages ? (
                        <Image
                          src={cover.thumbSrc}
                          alt={cover.label}
                          fill
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between p-3">
                          <span className="text-[10px] font-medium text-terracotta">
                            Back #{cover.pageNumber}
                          </span>
                          <p className="font-editorial text-sm font-semibold text-dark-brown">
                            {cover.label}
                          </p>
                        </div>
                      )}
                      {selected && (
                        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-terracotta text-offwhite">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inner Pages Grid */}
      <section aria-labelledby="inner-pages-heading" className="mt-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="inner-pages-heading"
              className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl"
            >
              2. Pick Your Inner Pages
            </h2>
            <p className="text-xs text-muted-brown sm:text-sm">
              Tap any page to preview it large, or tap + Add. Minimum{" "}
              {minInnerSides}, maximum {maxInnerSides} inner sides (even numbers only).
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {innerPages.map((page) => {
            const selected = order.selectedPageNumbers.includes(page.pageNumber);
            const globalIndex = loveAnniversaryPages.findIndex(
              (p) => p.pageNumber === page.pageNumber
            );
            const orderPos =
              order.selectedPageNumbers.indexOf(page.pageNumber) + 1;

            return (
              <div
                key={page.id}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-offwhite shadow-xs transition-all ${
                  selected
                    ? "border-terracotta ring-2 ring-terracotta/25"
                    : "border-cream"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewIndex(globalIndex)}
                  aria-label={`Preview ${page.label} (Page ${page.pageNumber})`}
                  className="group relative aspect-[3/4] w-full overflow-hidden bg-cream/30 text-left focus-visible:outline-2 focus-visible:outline-terracotta"
                >
                  {loveAnniversaryMeta.hasGeneratedImages ? (
                    <Image
                      src={page.thumbSrc}
                      alt={`${page.label} (Page ${page.pageNumber})`}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-gradient-to-br from-offwhite to-soft-blush/25 p-3">
                      <span className="text-[11px] font-semibold text-terracotta">
                        Page {page.pageNumber}
                      </span>
                      <p className="font-editorial text-center text-base font-semibold text-dark-brown">
                        {page.label}
                      </p>
                      <span className="inline-flex items-center justify-center gap-1 text-[10px] text-muted-brown">
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        Tap to preview
                      </span>
                    </div>
                  )}

                  <span className="absolute left-2 top-2 rounded-full bg-offwhite/90 px-2 py-0.5 text-[10px] font-semibold text-dark-brown shadow-xs">
                    #{page.pageNumber}
                  </span>

                  {selected && (
                    <span className="absolute right-2 top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-terracotta px-1.5 text-[11px] font-semibold text-offwhite shadow">
                      {orderPos}
                    </span>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 p-2.5">
                  <span className="truncate text-xs font-medium text-dark-brown">
                    {page.label}
                  </span>
                  <button
                    type="button"
                    disabled={!selected && !canAddMore}
                    onClick={() => handleTogglePage(page)}
                    aria-pressed={selected}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selected
                        ? "bg-terracotta text-offwhite"
                        : "border border-cream bg-cream/40 text-dark-brown hover:bg-cream disabled:opacity-40"
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chosen Pages Order & Live Open-Magazine Preview */}
      <section
        aria-labelledby="chosen-order-heading"
        className="mt-10 rounded-3xl border border-cream bg-offwhite p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="chosen-order-heading"
              className="font-editorial text-2xl font-semibold text-dark-brown"
            >
              3. Your Magazine Order &amp; Spread Preview
            </h2>
            <p className="text-xs text-muted-brown">
              {selectedCount} inner sides = {pagesCount}{" "}
              {pagesCount === 1 ? "page" : "pages"}, plus front and back covers
            </p>
          </div>

          {selectedCount > 0 && (
            <div className="rounded-xl border border-cream bg-cream/30 px-3.5 py-2 text-right">
              <p className="font-editorial text-xl font-semibold text-terracotta">
                {priceDisplay.label}
              </p>
              <p className="text-[11px] text-muted-brown">
                {priceDisplay.subtext}
              </p>
            </div>
          )}
        </div>

        {order.selectedPageNumbers.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-cream p-6 text-center text-sm text-muted-brown">
            No inner pages selected yet. Tap pages above to build your magazine.
          </p>
        ) : (
          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            {/* Reorderable list */}
            <div className="space-y-2 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-brown">
                Reorder Selected Pages
              </p>
              <ul className="space-y-2">
                {order.selectedPageNumbers.map((pageNum, idx) => {
                  const pageObj = loveAnniversaryPages.find(
                    (p) => p.pageNumber === pageNum
                  );
                  return (
                    <li
                      key={`${pageNum}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-cream bg-cream/25 px-3 py-2 text-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-semibold text-offwhite">
                          {idx + 1}
                        </span>
                        <span className="truncate font-medium text-dark-brown">
                          Page #{pageNum} · {pageObj?.label ?? ""}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMove(idx, -1)}
                          disabled={idx === 0}
                          aria-label={`Move page ${pageNum} up`}
                          className="rounded-lg p-1.5 text-dark-brown hover:bg-cream disabled:opacity-30"
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMove(idx, 1)}
                          disabled={idx === order.selectedPageNumbers.length - 1}
                          aria-label={`Move page ${pageNum} down`}
                          className="rounded-lg p-1.5 text-dark-brown hover:bg-cream disabled:opacity-30"
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (pageObj) handleTogglePage(pageObj);
                          }}
                          aria-label={`Remove page ${pageNum}`}
                          className="rounded-lg p-1.5 text-muted-brown hover:bg-soft-blush/50 hover:text-terracotta"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Live Open-Magazine Spread Preview */}
            <div className="lg:col-span-6">
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-brown">
                <BookOpen className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                Live Spread Preview
              </p>
              <div className="space-y-3">
                {chosenSpreads.map(([left, right], spreadIdx) => (
                  <div
                    key={`spread-${spreadIdx}`}
                    className="grid grid-cols-2 overflow-hidden rounded-xl border border-dark-brown/15 bg-offwhite shadow-xs"
                  >
                    <div className="border-r border-cream p-3 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-muted-brown">
                        Side {spreadIdx * 2 + 1}
                      </span>
                      <p className="font-editorial mt-1 text-base font-semibold text-dark-brown">
                        Page #{left}
                      </p>
                    </div>
                    <div className="p-3 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-muted-brown">
                        Side {spreadIdx * 2 + 2}
                      </span>
                      <p className="font-editorial mt-1 text-base font-semibold text-dark-brown">
                        {right !== null ? `Page #${right}` : "Need 1 more page"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cream bg-offwhite/95 px-4 py-3 shadow-lg backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-dark-brown">
              {selectedCount} of {maxInnerSides} sides selected
            </p>
            {validationHint ? (
              <p className="truncate text-xs font-medium text-terracotta">
                {validationHint}
              </p>
            ) : (
              <p className="truncate text-xs text-muted-brown">
                {pagesCount} pages + covers · {priceDisplay.label}
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={!isValidSelection}
            onClick={handleContinue}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-offwhite shadow-sm transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Large Preview Modal */}
      {previewIndex !== null && (
        <PagePreviewModal
          pages={loveAnniversaryPages}
          activeIndex={previewIndex}
          isSelected={isPageSelected}
          canAddMore={canAddMore}
          onClose={() => setPreviewIndex(null)}
          onNavigate={(nextIdx) => setPreviewIndex(nextIdx)}
          onTogglePage={handleTogglePage}
        />
      )}
    </div>
  );
}
