import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { faqs, siteImages } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import FaqAccordion from "@/components/faq/FaqAccordion";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about on-grid, off-grid and hybrid solar systems, quotations, sizing, service areas, maintenance and repair from NRCS Solar System, Bara Bazar, serving across Pakistan.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered honestly"
        description="System types, quotations, sizing, service areas and repairs — the answers our customers ask for most."
        image={siteImages.faqHero}
        imageAlt={siteImages.faqHeroAlt}
        breadcrumb="FAQ"
      />

      <section className="bg-background">
        <div className="container-x grid items-start gap-10 py-20 lg:grid-cols-[1.5fr_1fr] lg:py-28 2xl:py-32">
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>

          <Reveal className="lg:sticky lg:top-32">
            <aside className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white shadow-[0_28px_60px_-38px_rgb(0_51_122/0.7)] sm:p-8">
              <div
                className="bg-panel-grid absolute inset-0"
                aria-hidden="true"
              />
              <div
                className="absolute -top-20 right-0 h-52 w-52 rounded-full bg-primary/30 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="font-display text-2xl font-bold">
                  Still have a question?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Every roof and load is different. Ask us directly and get an
                  answer for your exact situation — including a quotation
                  based on your bill.
                </p>
                <div className="mt-6 space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <Link href="/contact">
                      <MessageCircle aria-hidden="true" />
                      Ask a Question
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-white/25 bg-white/5 text-white hover:border-accent hover:text-accent"
                  >
                    <a href={siteConfig.phones[0].href}>
                      <Phone aria-hidden="true" />
                      Call {siteConfig.phones[0].label}
                    </a>
                  </Button>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-h-11 items-center justify-center gap-2 text-sm font-bold break-all text-white/80 transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </div>
                <p className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-sm text-white/60">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    {siteConfig.address.line}
                    <br />
                    {siteConfig.serviceArea}
                  </span>
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
