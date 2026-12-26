import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/data/policies";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about sides, pages, photo sharing, revisions, and payments at The Bandhan Frames.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
        FAQ
      </p>
      <h1 className="font-editorial mt-2 text-4xl font-semibold text-dark-brown sm:text-5xl">
        Frequently Asked Questions
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-brown">
        Everything you need to know before starting your customised magazine order.
      </p>

      <div className="mt-8">
        <FaqAccordion items={faqs} />
      </div>

      <div className="mt-10 rounded-2xl border border-cream bg-cream/35 p-6 text-center">
        <p className="font-editorial text-2xl font-semibold text-dark-brown">
          Ready to build your issue?
        </p>
        <Link
          href="/order"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-offwhite transition-colors hover:bg-terracotta-dark"
        >
          <span>Start order builder</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
