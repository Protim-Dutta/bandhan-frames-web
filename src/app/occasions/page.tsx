import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { occasions } from "@/data/occasions";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Occasions",
  description:
    "Explore Birthday, Anniversary, Love, and Gift customised keepsake magazines by The Bandhan Frames.",
};

export default function OccasionsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
          Occasions
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-semibold text-dark-brown sm:text-5xl">
          Crafted for moments worth holding onto
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-brown">
          {siteConfig.productLine}. Choose the occasion that fits your story, then personalise your layout and side count in our guided order builder.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {occasions.map((occ) => (
          <article
            key={occ.id}
            className="flex flex-col justify-between rounded-3xl border border-cream bg-offwhite p-6 shadow-sm sm:p-8"
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-terracotta">
                {occ.accentLabel}
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-dark-brown">
                {occ.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-dark-brown/80">
                {occ.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-brown">
                {occ.description}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/order?occasion=${occ.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-offwhite transition-colors hover:bg-terracotta-dark"
              >
                <span>Order {occ.name} issue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/templates?occasion=${occ.id}`}
                className="inline-flex items-center rounded-full border border-cream px-5 py-2.5 text-sm font-medium text-dark-brown transition-colors hover:bg-cream/50"
              >
                View templates
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
