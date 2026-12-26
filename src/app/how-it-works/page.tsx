import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { howItWorksSteps } from "@/data/policies";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How to order a customised keepsake magazine from The Bandhan Frames via our guided builder and WhatsApp.",
};

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
        How it works
      </p>
      <h1 className="font-editorial mt-2 text-4xl font-semibold text-dark-brown sm:text-5xl">
        From your camera roll to a glossy keepsake
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-brown">
        {siteConfig.productLine}. We keep ordering personal and effortless — no accounts, no file uploads on the website, and a PDF proof before printing.
      </p>

      <div className="mt-10 space-y-4">
        {howItWorksSteps.map((item) => (
          <div
            key={item.step}
            className="flex flex-col gap-3 rounded-2xl border border-cream bg-offwhite p-6 shadow-sm sm:flex-row sm:items-start sm:gap-6"
          >
            <span className="font-editorial text-3xl font-semibold text-terracotta">
              {item.step}
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-dark-brown">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-brown sm:text-base">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/order"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-medium text-offwhite shadow-md transition-colors hover:bg-terracotta-dark"
        >
          <span>Create your magazine</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
