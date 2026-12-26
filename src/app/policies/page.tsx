import type { Metadata } from "next";
import { policySections, orderConfirmationNotice } from "@/data/policies";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Payment, revision, PDF approval, and delivery policies for The Bandhan Frames.",
};

export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
        Policies
      </p>
      <h1 className="font-editorial mt-2 text-4xl font-semibold text-dark-brown sm:text-5xl">
        Payment, Revisions &amp; Delivery
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-brown">
        {orderConfirmationNotice}
      </p>

      <div className="mt-8 space-y-6">
        {policySections.map((section) => (
          <section
            key={section.id}
            className="rounded-2xl border border-cream bg-offwhite p-6 shadow-sm"
          >
            <h2 className="font-editorial text-2xl font-semibold text-dark-brown">
              {section.title}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-brown sm:text-base">
              {section.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
