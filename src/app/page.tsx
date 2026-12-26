import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { occasions } from "@/data/occasions";
import { templates } from "@/data/templates";
import { magazinePricingConfig } from "@/data/pricing";
import { faqs, howItWorksSteps } from "@/data/policies";
import { getPagesFromSides } from "@/lib/pricing";
import { PageTurnMotion } from "@/components/ui/PageTurnMotion";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { ValentineHero } from "@/components/home/ValentineHero";

export default function HomePage() {
  const priceEntries = Object.entries(
    magazinePricingConfig.templatePricesByInnerSides
  ).map(([sidesStr, price]) => ({
    sides: Number(sidesStr),
    pages: getPagesFromSides(Number(sidesStr)),
    price,
  }));

  const featuredTemplates = [
    templates[0], // BD-01
    templates[3], // AN-01
    templates[6], // LV-01
    templates[9], // GF-01
  ];

  return (
    <div className="space-y-16 pb-16 sm:space-y-24 sm:pb-24">
      {/* Featured Valentine / Anniversary "Love" Hero */}
      <ValentineHero />

      {/* 4 Occasion Cards */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
              Occasions
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
              An issue for every chapter
            </h2>
          </div>
          <Link
            href="/occasions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
          >
            <span>Explore occasions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((occ, idx) => (
            <PageTurnMotion key={occ.id} delay={idx * 0.05}>
              <Link
                href={`/order?occasion=${occ.id}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-cream bg-offwhite p-5 shadow-sm transition-all hover:border-terracotta/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-terracotta">
                    {occ.accentLabel}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-dark-brown">
                    {occ.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-brown">
                    {occ.tagline}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-terracotta transition-transform group-hover:translate-x-0.5">
                  Start this issue <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </PageTurnMotion>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream/35 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
                Process
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
                How it works
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              <span>Full walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-cream bg-offwhite p-5 shadow-sm"
              >
                <span className="font-editorial text-2xl font-semibold text-terracotta">
                  {item.step}
                </span>
                <h3 className="font-editorial mt-2 text-xl font-semibold text-dark-brown">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-brown">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price Preview */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl border border-cream bg-offwhite p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
                Template Pricing
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
                Clear pricing by inner sides
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-brown">
                2 sides equal 1 page, plus front and back covers. Template orders include 1 revision. {magazinePricingConfig.deliveryExtraNote}.
              </p>
              <p className="mt-2 text-xs text-muted-brown">
                Other side counts and fully custom designs are confirmed directly on WhatsApp.
              </p>
              <Link
                href="/order"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-offwhite transition-colors hover:bg-terracotta-dark"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Try the side visualiser</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
              {priceEntries.map((tier) => (
                <div
                  key={tier.sides}
                  className="rounded-2xl border border-cream bg-cream/30 p-4 sm:p-5"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-brown">
                    {tier.sides} inner sides · {tier.pages} pages
                  </p>
                  <p className="font-editorial mt-1 text-3xl font-semibold text-dark-brown">
                    {magazinePricingConfig.currencySymbol}
                    {tier.price}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-terracotta">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>+ front &amp; back covers</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sample Gallery */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
              Templates
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
              Preview our upcoming editions
            </h2>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
          >
            <span>View all templates</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featuredTemplates.map((tpl) => (
            <TemplateCard key={tpl.id} template={tpl} />
          ))}
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
              Questions
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-dark-brown sm:text-4xl">
              Frequently asked
            </h2>
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
          >
            <span>Read all FAQs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6">
          <FaqAccordion items={faqs.slice(0, 3)} />
        </div>
      </section>
    </div>
  );
}
