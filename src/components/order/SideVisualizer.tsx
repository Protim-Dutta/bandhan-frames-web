"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Minus, Plus, BookOpen } from "lucide-react";
import { magazinePricingConfig } from "@/data/pricing";
import type { DesignType } from "@/lib/order-types";
import {
  clampInnerSides,
  getOrderPriceDisplay,
  getPagesFromSides,
  getTotalSidesWithCovers,
} from "@/lib/pricing";

interface SideVisualizerProps {
  innerSides: number;
  designType: DesignType | null;
  onChange: (nextSides: number) => void;
}

export function SideVisualizer({
  innerSides,
  designType,
  onChange,
}: SideVisualizerProps) {
  const shouldReduceMotion = useReducedMotion();
  const { minInnerSides, maxInnerSides, innerSidesStep } = magazinePricingConfig;
  const pages = getPagesFromSides(innerSides);
  const totalWithCovers = getTotalSidesWithCovers(innerSides);
  const priceDisplay = getOrderPriceDisplay(designType, innerSides);

  const handleStep = (delta: number) => {
    onChange(clampInnerSides(innerSides + delta));
  };

  // Generate inner spread pairs (each spread = 2 inner sides)
  const spreadCount = pages;
  const spreads = Array.from({ length: spreadCount }, (_, index) => ({
    spreadNumber: index + 1,
    leftSide: index * 2 + 1,
    rightSide: index * 2 + 2,
  }));

  return (
    <div className="space-y-6">
      {/* Always-visible sides/pages summary */}
      <div className="rounded-2xl border border-cream bg-cream/35 p-4 text-center sm:p-5">
        <p className="font-editorial text-2xl font-semibold text-dark-brown sm:text-3xl">
          {innerSides} inner sides = {pages} pages, plus front and back covers
        </p>
        <p className="mt-1 text-xs text-muted-brown">
          {totalWithCovers} sides total (maximum{" "}
          {maxInnerSides + magazinePricingConfig.coverSides} including covers) ·
          Fixed editorial magazine size
        </p>

        {priceDisplay.showPrice && (
          <div className="mt-3 inline-flex flex-col items-center rounded-xl border border-cream bg-offwhite px-4 py-2 shadow-xs">
            <span className="font-editorial text-2xl font-semibold text-terracotta">
              {priceDisplay.label}
            </span>
            <span className="text-[11px] text-muted-brown">
              {priceDisplay.subtext}
            </span>
          </div>
        )}
      </div>

      {/* Large - / + buttons and slider */}
      <div className="rounded-2xl border border-cream bg-offwhite p-4 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleStep(-innerSidesStep)}
            disabled={innerSides <= minInnerSides}
            aria-label={`Decrease inner sides by ${innerSidesStep}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream bg-offwhite text-dark-brown shadow-xs transition-colors hover:bg-cream/60 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-terracotta"
          >
            <Minus className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex-1 text-center">
            <span className="text-xs uppercase tracking-[0.16em] text-muted-brown">
              Inner Sides
            </span>
            <div className="font-editorial text-4xl font-semibold text-dark-brown">
              {innerSides}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleStep(innerSidesStep)}
            disabled={innerSides >= maxInnerSides}
            aria-label={`Increase inner sides by ${innerSidesStep}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream bg-offwhite text-dark-brown shadow-xs transition-colors hover:bg-cream/60 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-terracotta"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <label htmlFor="inner-sides-slider" className="sr-only">
            Select inner sides between {minInnerSides} and {maxInnerSides}
          </label>
          <input
            id="inner-sides-slider"
            type="range"
            min={minInnerSides}
            max={maxInnerSides}
            step={innerSidesStep}
            value={innerSides}
            onChange={(e) => onChange(clampInnerSides(Number(e.target.value)))}
            className="magazine-slider"
          />
          <div className="mt-2 flex justify-between text-[11px] text-muted-brown">
            <span>{minInnerSides} sides</span>
            <span>12 sides</span>
            <span>20 sides</span>
            <span>{maxInnerSides} sides</span>
          </div>
        </div>
      </div>

      {/* Open-magazine preview */}
      <div className="rounded-2xl border border-cream bg-cream/25 p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-xs text-muted-brown">
          <span className="inline-flex items-center gap-1.5 font-medium text-dark-brown">
            <BookOpen className="h-4 w-4 text-terracotta" aria-hidden="true" />
            Open Magazine Preview
          </span>
          <span>
            {pages} inner {pages === 1 ? "page" : "pages"} + 2 covers
          </span>
        </div>

        <div className="mx-auto grid max-w-md grid-cols-2 overflow-hidden rounded-xl border border-dark-brown/15 bg-offwhite shadow-md">
          {/* Left page */}
          <div className="border-r border-cream bg-offwhite p-4 sm:p-5">
            <div className="aspect-[3/4] rounded-lg border border-dashed border-cream bg-cream/20 p-3 flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-widest text-muted-brown">
                Side {Math.max(1, innerSides - 1)}
              </span>
              <div className="space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-cream" />
                <div className="h-2 w-1/2 rounded bg-cream/80" />
              </div>
              <div className="h-14 rounded bg-soft-blush/35" />
            </div>
          </div>

          {/* Right page */}
          <div className="bg-offwhite p-4 sm:p-5">
            <div className="aspect-[3/4] rounded-lg border border-dashed border-cream bg-cream/20 p-3 flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-widest text-muted-brown text-right">
                Side {innerSides}
              </span>
              <div className="h-16 rounded bg-terracotta/15" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-cream" />
                <div className="h-2 w-2/3 rounded bg-cream/80" />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic page thumbnails */}
        <div className="mt-5">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-brown">
            Magazine Map ({totalWithCovers} sides)
          </p>
          <div className="flex flex-wrap gap-2">
            {/* Front Cover */}
            <div className="flex h-12 w-10 flex-col items-center justify-center rounded border border-terracotta bg-terracotta text-[9px] font-semibold text-offwhite shadow-xs">
              <span>Cover</span>
              <span>Front</span>
            </div>

            <AnimatePresence initial={false}>
              {spreads.map((spread) => (
                <motion.div
                  key={spread.spreadNumber}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.18 }}
                  className="flex h-12 w-14 overflow-hidden rounded border border-cream bg-offwhite text-[9px] text-muted-brown shadow-xs"
                  title={`Page ${spread.spreadNumber}: Sides ${spread.leftSide}–${spread.rightSide}`}
                >
                  <div className="flex flex-1 items-center justify-center border-r border-cream/80">
                    {spread.leftSide}
                  </div>
                  <div className="flex flex-1 items-center justify-center">
                    {spread.rightSide}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Back Cover */}
            <div className="flex h-12 w-10 flex-col items-center justify-center rounded border border-terracotta bg-terracotta text-[9px] font-semibold text-offwhite shadow-xs">
              <span>Cover</span>
              <span>Back</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
