"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { occasions } from "@/data/occasions";
import { templates } from "@/data/templates";
import type { OccasionId } from "@/lib/order-types";
import { TemplateCard } from "@/components/templates/TemplateCard";

export default function TemplatesPage() {
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionId | "all">(
    "all"
  );

  const filtered =
    selectedOccasion === "all"
      ? templates
      : templates.filter((tpl) => tpl.occasion === selectedOccasion);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
            Templates
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold text-dark-brown sm:text-5xl">
            Magazine Editions
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-brown">
            Browse upcoming template styles by occasion, or choose a fully custom design in the order builder. Template orders include 1 revision.
          </p>
        </div>

        <Link
          href="/order"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-offwhite shadow-sm transition-colors hover:bg-terracotta-dark"
        >
          <span>Start order</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Filter pills */}
      <div
        role="tablist"
        aria-label="Filter templates by occasion"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedOccasion === "all"}
          onClick={() => setSelectedOccasion("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedOccasion === "all"
              ? "bg-terracotta text-offwhite"
              : "border border-cream bg-offwhite text-dark-brown hover:bg-cream/50"
          }`}
        >
          All occasions
        </button>
        {occasions.map((occ) => (
          <button
            key={occ.id}
            type="button"
            role="tab"
            aria-selected={selectedOccasion === occ.id}
            onClick={() => setSelectedOccasion(occ.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedOccasion === occ.id
                ? "bg-terracotta text-offwhite"
                : "border border-cream bg-offwhite text-dark-brown hover:bg-cream/50"
            }`}
          >
            {occ.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((tpl) => (
          <TemplateCard key={tpl.id} template={tpl} />
        ))}
      </div>
    </div>
  );
}
