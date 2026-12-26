"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { occasions } from "@/data/occasions";
import { templates } from "@/data/templates";
import { magazinePricingConfig } from "@/data/pricing";
import { orderConfirmationNotice, orderTerms } from "@/data/policies";
import { siteConfig } from "@/data/site";
import type { DesignType, OccasionId, OrderState } from "@/lib/order-types";
import {
  clearOrderState,
  createInitialOrderState,
  loadOrderState,
  saveOrderState,
} from "@/lib/order-storage";
import { getOrderPriceDisplay, getPagesFromSides } from "@/lib/pricing";
import { getTodayIsoDate, validateStep } from "@/lib/validation";
import { buildWhatsAppMessage } from "@/lib/whatsapp-message";
import { buildWhatsAppUrl } from "@/lib/integrations/whatsapp";
import {
  trackBuilderStart,
  trackBuilderStep,
  trackWhatsAppClick,
} from "@/lib/integrations/meta-pixel";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { SideVisualizer } from "./SideVisualizer";

const STEP_TITLES = [
  "Occasion",
  "Design",
  "Sides",
  "Details",
  "Summary",
  "WhatsApp",
] as const;

const COLLECTION_STEP_TITLES = [
  "Collection",
  "Details",
  "Summary",
  "WhatsApp",
] as const;

export function OrderBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<OrderState>(() => createInitialOrderState());
  const [hydrated, setHydrated] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const trackedStartRef = useRef(false);

  // Hydrate from localStorage + optional ?occasion= query param
  useEffect(() => {
    const saved = loadOrderState();
    const paramOccasion = searchParams.get("occasion") as OccasionId | null;
    const validOccasion = occasions.some((o) => o.id === paramOccasion);

    const nextState: OrderState =
      validOccasion && paramOccasion
        ? {
            ...saved,
            flowMode: "standard",
            step: saved.occasion === paramOccasion ? saved.step : 1,
            occasion: paramOccasion,
            templateId: saved.occasion === paramOccasion ? saved.templateId : null,
          }
        : saved;

    queueMicrotask(() => {
      setOrder(nextState);
      setHydrated(true);
    });

    if (!trackedStartRef.current) {
      trackBuilderStart();
      trackedStartRef.current = true;
    }
  }, [searchParams]);

  // Persist on every change after hydration
  useEffect(() => {
    if (hydrated) {
      saveOrderState(order);
    }
  }, [order, hydrated]);

  const occasionTemplates = useMemo(() => {
    if (!order.occasion) return [];
    return templates.filter((tpl) => tpl.occasion === order.occasion);
  }, [order.occasion]);

  const selectedOccasionObj = occasions.find((o) => o.id === order.occasion);
  const priceDisplay = getOrderPriceDisplay(order.designType, order.innerSides);
  const pages = getPagesFromSides(order.innerSides);
  const whatsappMessage = useMemo(() => buildWhatsAppMessage(order), [order]);
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  const goToStep = (nextStep: number) => {
    setErrors({});
    setOrder((prev) => ({ ...prev, step: nextStep }));
    trackBuilderStep(nextStep, STEP_TITLES[nextStep - 1] ?? "Step", {
      occasion: order.occasion ?? "none",
      designType: order.designType ?? "none",
      innerSides: order.innerSides,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    const result = validateStep(order, order.step);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    if (order.step < STEP_TITLES.length) {
      goToStep(order.step + 1);
    }
  };

  const isCollectionFlow = order.flowMode === "collection";

  const handleBack = () => {
    if (isCollectionFlow && order.step === 4) {
      router.push(
        order.collectionSlug
          ? `/collection/${order.collectionSlug}`
          : "/collection/love-anniversary"
      );
      return;
    }
    if (order.step > 1) {
      goToStep(order.step - 1);
    }
  };

  const handleSelectOccasion = (occasionId: OccasionId) => {
    setErrors({});
    setOrder((prev) => ({
      ...prev,
      occasion: occasionId,
      templateId: prev.occasion === occasionId ? prev.templateId : null,
    }));
  };

  const handleSelectDesignType = (designType: DesignType) => {
    setErrors({});
    setOrder((prev) => ({
      ...prev,
      designType,
      templateId: designType === "custom" ? null : prev.templateId,
    }));
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    clearOrderState();
    setErrors({});
    setOrder(createInitialOrderState());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const displayStepNumber = isCollectionFlow
    ? Math.max(2, order.step - 2)
    : order.step;
  const displayTotalSteps = isCollectionFlow
    ? COLLECTION_STEP_TITLES.length
    : STEP_TITLES.length;
  const displayStepTitle = isCollectionFlow
    ? COLLECTION_STEP_TITLES[displayStepNumber - 1] ?? "Order"
    : STEP_TITLES[order.step - 1];
  const progressPercent = Math.round(
    (displayStepNumber / displayTotalSteps) * 100
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header & Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
              Step {displayStepNumber} of {displayTotalSteps} ·{" "}
              {displayStepTitle}
            </p>
            <h1 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
              Create your magazine
            </h1>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream px-3 py-1.5 text-xs text-muted-brown transition-colors hover:bg-cream/50 hover:text-dark-brown"
            title="Start a fresh order"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-cream"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Order builder progress"
        >
          <div
            className="h-full rounded-full bg-terracotta transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mt-2 hidden justify-between text-[11px] text-muted-brown sm:flex">
          {(isCollectionFlow ? COLLECTION_STEP_TITLES : STEP_TITLES).map(
            (title, idx) => {
              const stepNum = idx + 1;
              const active = stepNum === displayStepNumber;
              const completed = stepNum < displayStepNumber;
              return (
                <span
                  key={title}
                  className={
                    active
                      ? "font-semibold text-terracotta"
                      : completed
                        ? "text-dark-brown"
                        : ""
                  }
                >
                  {stepNum}. {title}
                </span>
              );
            }
          )}
        </div>
      </div>

      {/* Step Content */}
      <div className="rounded-3xl border border-cream bg-offwhite p-5 shadow-sm sm:p-8">
        {/* STEP 1: OCCASION */}
        {order.step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
                What is the occasion?
              </h2>
              <p className="mt-1 text-sm text-muted-brown">
                {siteConfig.productLine}. Choose the theme for your keepsake issue.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {occasions.map((occ) => {
                const selected = order.occasion === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => handleSelectOccasion(occ.id)}
                    aria-pressed={selected}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-terracotta ${
                      selected
                        ? "border-terracotta bg-cream/35 ring-2 ring-terracotta/25"
                        : "border-cream bg-offwhite hover:border-terracotta/50"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta">
                          {occ.accentLabel}
                        </span>
                        {selected && (
                          <Check
                            className="h-4 w-4 text-terracotta"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="font-editorial mt-1.5 text-2xl font-semibold text-dark-brown">
                        {occ.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-brown">
                        {occ.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {errors.occasion && (
              <p role="alert" className="text-sm font-medium text-terracotta">
                {errors.occasion}
              </p>
            )}
          </div>
        )}

        {/* STEP 2: DESIGN TYPE */}
        {order.step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
                Choose your design style
              </h2>
              <p className="mt-1 text-sm text-muted-brown">
                Pick a template for{" "}
                <span className="font-medium text-dark-brown">
                  {selectedOccasionObj?.name ?? "your occasion"}
                </span>{" "}
                or request a fully custom layout.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleSelectDesignType("template")}
                aria-pressed={order.designType === "template"}
                className={`rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-terracotta ${
                  order.designType === "template"
                    ? "border-terracotta bg-cream/35 ring-2 ring-terracotta/25"
                    : "border-cream bg-offwhite hover:border-terracotta/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-xl font-semibold text-dark-brown">
                    Choose a template
                  </span>
                  {order.designType === "template" && (
                    <Check className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-brown">
                  Curated editorial layouts ·{" "}
                  {magazinePricingConfig.templateRevisionNote}
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectDesignType("custom")}
                aria-pressed={order.designType === "custom"}
                className={`rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-terracotta ${
                  order.designType === "custom"
                    ? "border-terracotta bg-cream/35 ring-2 ring-terracotta/25"
                    : "border-cream bg-offwhite hover:border-terracotta/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-xl font-semibold text-dark-brown">
                    Fully custom design
                  </span>
                  {order.designType === "custom" && (
                    <Check className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-brown">
                  Bespoke layout designed from scratch with our team
                </p>
              </button>
            </div>

            {errors.designType && (
              <p role="alert" className="text-sm font-medium text-terracotta">
                {errors.designType}
              </p>
            )}

            {/* Template gallery filtered by occasion */}
            {order.designType === "template" && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-brown">
                  {selectedOccasionObj?.name} Templates (
                  {magazinePricingConfig.templateRevisionNote})
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {occasionTemplates.map((tpl) => (
                    <TemplateCard
                      key={tpl.id}
                      template={tpl}
                      selected={order.templateId === tpl.id}
                      onSelect={(id) => {
                        setErrors({});
                        setOrder((prev) => ({ ...prev, templateId: id }));
                      }}
                    />
                  ))}
                </div>
                {errors.templateId && (
                  <p role="alert" className="text-sm font-medium text-terracotta">
                    {errors.templateId}
                  </p>
                )}
              </div>
            )}

            {/* Custom design notice + optional idea */}
            {order.designType === "custom" && (
              <div className="space-y-4 rounded-2xl border border-cream bg-cream/30 p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-dark-brown">
                  {magazinePricingConfig.customDesignNotice}
                </p>
                <div>
                  <label
                    htmlFor="custom-idea"
                    className="block text-xs font-medium uppercase tracking-wider text-muted-brown"
                  >
                    Your idea (optional)
                  </label>
                  <textarea
                    id="custom-idea"
                    rows={3}
                    value={order.customIdea}
                    onChange={(e) =>
                      setOrder((prev) => ({
                        ...prev,
                        customIdea: e.target.value,
                      }))
                    }
                    placeholder="Share a theme, colour mood, or story idea..."
                    className="mt-1.5 w-full rounded-xl border border-cream bg-offwhite px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-muted-brown/60 focus:border-terracotta focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: SIDES */}
        {order.step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
                Choose inner sides
              </h2>
              <p className="mt-1 text-sm text-muted-brown">
                2 sides = 1 page. Choose from {magazinePricingConfig.minInnerSides}{" "}
                to {magazinePricingConfig.maxInnerSides} inner sides in steps of{" "}
                {magazinePricingConfig.innerSidesStep}.
              </p>
            </div>

            <SideVisualizer
              innerSides={order.innerSides}
              designType={order.designType}
              onChange={(nextSides) =>
                setOrder((prev) => ({ ...prev, innerSides: nextSides }))
              }
            />

            {errors.innerSides && (
              <p role="alert" className="text-sm font-medium text-terracotta">
                {errors.innerSides}
              </p>
            )}
          </div>
        )}

        {/* STEP 4: DETAILS */}
        {order.step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
                Your delivery details
              </h2>
              <p className="mt-1 text-sm text-muted-brown">
                No account needed. We use these details only for your WhatsApp order summary.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-sm font-medium text-dark-brown"
                >
                  Your name <span className="text-terracotta">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={order.details.name}
                  onChange={(e) =>
                    setOrder((prev) => ({
                      ...prev,
                      details: { ...prev.details, name: e.target.value },
                    }))
                  }
                  placeholder="e.g. Ananya Sharma"
                  className="mt-1.5 w-full rounded-xl border border-cream bg-offwhite px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-muted-brown/60 focus:border-terracotta focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium text-terracotta">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="needed-by"
                  className="block text-sm font-medium text-dark-brown"
                >
                  Date needed by <span className="text-terracotta">*</span>
                </label>
                <input
                  id="needed-by"
                  type="date"
                  required
                  min={getTodayIsoDate()}
                  value={order.details.neededBy}
                  onChange={(e) =>
                    setOrder((prev) => ({
                      ...prev,
                      details: { ...prev.details, neededBy: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-cream bg-offwhite px-3.5 py-2.5 text-sm text-dark-brown focus:border-terracotta focus:outline-none"
                />
                {errors.neededBy && (
                  <p role="alert" className="mt-1 text-xs font-medium text-terracotta">
                    {errors.neededBy}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city-pin"
                  className="block text-sm font-medium text-dark-brown"
                >
                  Delivery city and PIN code{" "}
                  <span className="text-terracotta">*</span>
                </label>
                <input
                  id="city-pin"
                  type="text"
                  required
                  value={order.details.cityAndPin}
                  onChange={(e) =>
                    setOrder((prev) => ({
                      ...prev,
                      details: { ...prev.details, cityAndPin: e.target.value },
                    }))
                  }
                  placeholder="e.g. Pune, 411001"
                  className="mt-1.5 w-full rounded-xl border border-cream bg-offwhite px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-muted-brown/60 focus:border-terracotta focus:outline-none"
                />
                {errors.cityAndPin && (
                  <p role="alert" className="mt-1 text-xs font-medium text-terracotta">
                    {errors.cityAndPin}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-note"
                  className="block text-sm font-medium text-dark-brown"
                >
                  Note (optional)
                </label>
                <textarea
                  id="customer-note"
                  rows={3}
                  value={order.details.note}
                  onChange={(e) =>
                    setOrder((prev) => ({
                      ...prev,
                      details: { ...prev.details, note: e.target.value },
                    }))
                  }
                  placeholder="Anything else we should know about your gift?"
                  className="mt-1.5 w-full rounded-xl border border-cream bg-offwhite px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-muted-brown/60 focus:border-terracotta focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: SUMMARY & TERMS */}
        {order.step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
                Review your order
              </h2>
              <p className="mt-1 text-sm text-muted-brown">
                Check your selections and confirm our terms before continuing to WhatsApp.
              </p>
            </div>

            <dl className="divide-y divide-cream rounded-2xl border border-cream bg-cream/25 px-4 py-2 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-brown">Reference</dt>
                <dd className="font-semibold text-dark-brown">
                  {order.referenceCode}
                </dd>
              </div>
              {isCollectionFlow ? (
                <>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-brown">Collection</dt>
                    <dd className="font-medium text-dark-brown">
                      {order.collectionName ?? "Love & Anniversary"}
                    </dd>
                  </div>
                  {order.recipientFor && (
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-muted-brown">For</dt>
                      <dd className="font-medium text-dark-brown">
                        {order.recipientFor === "girl" ? "Girl" : "Boy"}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-brown">Covers</dt>
                    <dd className="text-right font-medium text-dark-brown">
                      Front {order.coverFrontPage ?? "—"}, Back{" "}
                      {order.coverBackPage ?? "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-brown">Pages (in order)</dt>
                    <dd className="max-w-[60%] text-right font-medium text-dark-brown">
                      {order.selectedPageNumbers.join(", ")}
                    </dd>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-brown">Occasion</dt>
                    <dd className="font-medium text-dark-brown">
                      {selectedOccasionObj?.name ?? "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-brown">Design</dt>
                    <dd className="text-right font-medium text-dark-brown">
                      {order.designType === "template"
                        ? `Template ${order.templateId ?? ""}`
                        : "Fully custom"}
                      {order.designType === "custom" &&
                        order.customIdea.trim() && (
                          <span className="block text-xs font-normal text-muted-brown">
                            {order.customIdea.trim()}
                          </span>
                        )}
                    </dd>
                  </div>
                </>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-brown">Sides</dt>
                <dd className="text-right font-medium text-dark-brown">
                  {order.innerSides} inner sides = {pages} pages, plus front and back covers
                </dd>
              </div>
              {priceDisplay.showPrice && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-brown">Price</dt>
                  <dd className="text-right">
                    <span className="font-semibold text-terracotta">
                      {priceDisplay.label}
                    </span>
                    <span className="block text-xs text-muted-brown">
                      {priceDisplay.subtext}
                    </span>
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-brown">Needed by</dt>
                <dd className="font-medium text-dark-brown">
                  {order.details.neededBy}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-brown">Name</dt>
                <dd className="font-medium text-dark-brown">
                  {order.details.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-brown">City &amp; PIN</dt>
                <dd className="font-medium text-dark-brown">
                  {order.details.cityAndPin}
                </dd>
              </div>
              {order.details.note.trim() && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-brown">Note</dt>
                  <dd className="text-right font-medium text-dark-brown">
                    {order.details.note.trim()}
                  </dd>
                </div>
              )}
            </dl>

            {/* Terms checklist */}
            <div className="rounded-2xl border border-cream bg-offwhite p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Order Terms
              </p>
              <ul className="mt-3 space-y-2 text-sm text-dark-brown">
                {orderTerms.map((term) => (
                  <li key={term} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                      aria-hidden="true"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>

              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-cream bg-cream/30 p-3.5">
                <input
                  type="checkbox"
                  checked={order.agreedToTerms}
                  onChange={(e) => {
                    setErrors({});
                    setOrder((prev) => ({
                      ...prev,
                      agreedToTerms: e.target.checked,
                    }));
                  }}
                  className="mt-0.5 h-4 w-4 accent-terracotta"
                />
                <span className="text-sm font-medium text-dark-brown">
                  I agree to the terms above
                </span>
              </label>

              {errors.agreedToTerms && (
                <p role="alert" className="mt-2 text-xs font-medium text-terracotta">
                  {errors.agreedToTerms}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 6: WHATSAPP */}
        {order.step === 6 && (
          <div className="space-y-6">
            <div>
              <span className="inline-block rounded-full bg-soft-blush/70 px-3 py-1 text-xs font-semibold text-dark-brown">
                Reference: {order.referenceCode}
              </span>
              <h2 className="font-editorial mt-3 text-2xl font-semibold text-dark-brown sm:text-3xl">
                Continue on WhatsApp
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-brown">
                {orderConfirmationNotice}
              </p>
            </div>

            {whatsappUrl ? (
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      occasion: order.occasion,
                      designType: order.designType,
                      innerSides: order.innerSides,
                      collectionName: order.collectionName,
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-base font-medium text-offwhite shadow-md transition-colors hover:bg-terracotta-dark"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                </a>
                <p className="text-center text-xs text-muted-brown">
                  Opens WhatsApp with your pre-filled order message.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-cream bg-cream/30 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-brown">
                      WhatsApp Message Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleCopyMessage();
                        trackWhatsAppClick({
                          occasion: order.occasion,
                          designType: order.designType,
                          innerSides: order.innerSides,
                          collectionName: order.collectionName,
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1.5 text-xs font-medium text-offwhite transition-colors hover:bg-terracotta-dark"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-dark-brown">
                    {whatsappMessage}
                  </pre>
                </div>
                <p className="text-xs text-muted-brown">
                  Once our WhatsApp number is added in{" "}
                  <code className="rounded bg-cream/60 px-1 py-0.5">site.ts</code>
                  , this step will open WhatsApp directly with one tap.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-cream pt-6">
          {order.step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 rounded-full border border-cream bg-offwhite px-5 py-3 text-sm font-medium text-dark-brown transition-colors hover:bg-cream/50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <span />
          )}

          {order.step < STEP_TITLES.length && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-offwhite shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              <span>
                {order.step === 5 ? "Proceed to WhatsApp" : "Continue"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
