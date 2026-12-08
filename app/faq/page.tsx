import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";

import { siteConfig, whatsappLink } from "@/lib/config";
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
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8 lg:py-24">
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>

          <Reveal>
            <aside className="relative sticky top-36 overflow-hidden rounded-[2rem] bg-ink p-7 text-white">
              <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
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
                    <a
                      href={whatsappLink(
                        "Assalam-o-Alaikum, I have a question about solar systems.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle aria-hidden="true" />
                      Ask on WhatsApp
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-white/25 bg-white/5 text-white hover:border-primary hover:text-primary"
                  >
                    <a href={siteConfig.phones[0].href}>
                      <Phone aria-hidden="true" />
                      Call {siteConfig.phones[0].label}
                    </a>
                  </Button>
                </div>
                <p className="mt-6 text-sm text-white/60">
                  {siteConfig.address.line}
                  <br />
                  {siteConfig.serviceArea}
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
