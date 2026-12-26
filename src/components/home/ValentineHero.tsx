"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { magazinePricingConfig } from "@/data/pricing";
import {
  loveAnniversaryMeta,
  loveAnniversaryPages,
} from "@/data/loveAnniversaryPages";
import { getTodayIsoDate } from "@/lib/validation";

export function ValentineHero() {
  const { featuredHero } = siteConfig;
  const startingPrice = `${magazinePricingConfig.currencySymbol}${magazinePricingConfig.templatePricesByInnerSides[magazinePricingConfig.minInnerSides]}`;

  const showValentineBanner = useMemo(() => {
    if (!featuredHero.featuredUntil) return false;
    return getTodayIsoDate() <= featuredHero.featuredUntil;
  }, [featuredHero.featuredUntil]);

  const previewPages = useMemo(
    () =>
      loveAnniversaryPages
        .filter((p) => p.type === "inner")
        .slice(0, 5),
    []
  );

  return (
    <section className="relative overflow-hidden border-b border-cream bg-gradient-to-b from-soft-blush/35 via-offwhite to-offwhite">
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        {/* Optional Valentine's special banner */}
        {showValentineBanner && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/25 bg-soft-blush/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {featuredHero.bannerLabel}
            </span>
            {featuredHero.orderByNote.trim().length > 0 && (
              <span className="text-xs font-medium text-muted-brown">
                {featuredHero.orderByNote}
              </span>
            )}
          </div>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left copy + Gift Your Girl / Boy cards */}
          <div className="lg:col-span-7">
            <h1 className="font-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-dark-brown sm:text-5xl lg:text-6xl">
              {featuredHero.heading}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-brown sm:text-lg">
              {featuredHero.subheading}
            </p>

            {/* Starting price badge */}
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream bg-offwhite px-4 py-1.5 text-sm font-medium text-dark-brown shadow-xs">
              <span className="text-terracotta font-semibold">
                Starting at {startingPrice}
              </span>
              <span className="text-xs text-muted-brown">
                · {siteConfig.productLine}
              </span>
            </p>

            {/* Gift Your Girl / Gift Your Boy cards */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              <Link
                href={`${featuredHero.collectionSlug}?for=girl`}
                className="group rounded-2xl border border-cream bg-offwhite p-4 shadow-sm transition-all hover:border-terracotta hover:shadow-md focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta">
                    For Her
                  </span>
                  <Heart
                    className="h-4 w-4 text-terracotta transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-editorial mt-1.5 text-xl font-semibold text-dark-brown sm:text-2xl">
                  Gift Your Girl
                </p>
                <p className="mt-1 text-xs text-muted-brown">
                  Pick her favourite pages &amp; covers
                </p>
              </Link>

              <Link
                href={`${featuredHero.collectionSlug}?for=boy`}
                className="group rounded-2xl border border-cream bg-offwhite p-4 shadow-sm transition-all hover:border-terracotta hover:shadow-md focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta">
                    For Him
                  </span>
                  <Heart
                    className="h-4 w-4 text-terracotta transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-editorial mt-1.5 text-xl font-semibold text-dark-brown sm:text-2xl">
                  Gift Your Boy
                </p>
                <p className="mt-1 text-xs text-muted-brown">
                  Pick his favourite pages &amp; covers
                </p>
              </Link>
            </div>

            {/* Primary CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={featuredHero.collectionSlug}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-medium text-offwhite shadow-md transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                <span>Explore the collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/order"
                className="inline-flex items-center justify-center rounded-full border border-cream bg-offwhite px-6 py-3.5 text-sm font-medium text-dark-brown transition-colors hover:bg-cream/50"
              >
                All occasions
              </Link>
            </div>
          </div>

          {/* Right: Soft, slightly tilted open-magazine mockup strip */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm py-2">
              <div className="-rotate-2 rounded-3xl border border-cream bg-cream/50 p-4 shadow-xl transition-transform duration-500 hover:rotate-0">
                {/* Open Magazine Spread */}
                <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-dark-brown/10 bg-offwhite shadow-inner">
                  {previewPages.slice(0, 2).map((page, idx) => (
                    <div
                      key={page.id}
                      className={`relative aspect-[3/4] ${
                        idx === 0 ? "border-r border-cream" : ""
                      }`}
                    >
                      {loveAnniversaryMeta.hasGeneratedImages ? (
                        <Image
                          src={page.thumbSrc}
                          alt={`${page.label} (Page ${page.pageNumber})`}
                          fill
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-offwhite to-soft-blush/35 p-3">
                          <span className="text-[10px] uppercase tracking-widest text-muted-brown">
                            Page {page.pageNumber}
                          </span>
                          <p className="font-editorial text-center text-base font-semibold text-dark-brown">
                            {page.label}
                          </p>
                          <div className="h-10 rounded bg-cream/60" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Strip of additional real pages */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {previewPages.slice(2, 5).map((page) => (
                    <div
                      key={page.id}
                      className="relative aspect-[3/4] overflow-hidden rounded-lg border border-cream bg-offwhite shadow-xs"
                    >
                      {loveAnniversaryMeta.hasGeneratedImages ? (
                        <Image
                          src={page.thumbSrc}
                          alt={`${page.label} (Page ${page.pageNumber})`}
                          fill
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between p-2">
                          <span className="text-[9px] font-medium text-terracotta">
                            P.{page.pageNumber}
                          </span>
                          <p className="font-editorial text-[11px] font-semibold leading-tight text-dark-brown">
                            {page.label}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
