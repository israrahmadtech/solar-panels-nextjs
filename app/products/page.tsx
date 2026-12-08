import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Info, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { brandsNote } from "@/lib/products";
import ProductsExplorer from "@/components/products/ProductsExplorer";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse NRCS Solar System products: solar panels, hybrid and off-grid inverters, tubular and lithium batteries, mounting structures, solar water pumps, complete home and commercial packages, and electrical products. Quote-only pricing from Bara Bazar, KP.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Solar products for every load and site"
        description="Panels, inverters, batteries, structures and complete packages — supplied and installed by our Bara Bazar team across Pakistan."
        image="/images/commercial-field-installation.jpeg"
        imageAlt="Commercial solar field installation by NRCS"
        breadcrumb="Products"
      />

      <section className="bg-background">
        <div className="container-x py-14 lg:py-20 2xl:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Catalog"
              title={
                <>
                  Browse our{" "}
                  <span className="bg-[linear-gradient(100deg,#0060C0_0%,#1E9BE0_55%,#F59E0B_115%)] bg-clip-text text-transparent">
                    product range
                  </span>
                </>
              }
              description="Filter by category or search by name. Every product page explains typical specifications and who it suits — then request a quote sized to your load."
            />
          </Reveal>

          <Reveal className="mx-auto mt-10 max-w-4xl">
            <div className="flex flex-col items-start gap-3 rounded-[1.75rem] border border-accent/30 bg-sand p-5 sm:flex-row sm:items-center sm:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-white">
                <Info className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                <strong className="font-bold">Quote-only pricing.</strong> We
                do not list fixed prices because the right size depends on
                your load, roof and backup needs. {brandsNote}
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <ProductsExplorer />
          </div>

          <Reveal className="mt-16">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-10">
              <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
              <div
                className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-primary/30 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="font-display text-2xl font-bold text-balance sm:text-3xl">
                    Not sure which size you need?
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                    Use our load estimator to see your estimated load and a
                    suggested inverter size, then send it to us with your
                    enquiry for an accurate quotation.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <Link
                    href="/solar-systems"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#F59E0B_0%,#F97316_100%)] px-6 py-3 text-sm font-bold text-solar-foreground shadow-[0_12px_30px_-10px_rgb(245_158_11/0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    <Calculator className="size-4" aria-hidden="true" />
                    Estimate my load
                  </Link>
                  <a
                    href={siteConfig.phones[0].href}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-solar hover:text-solar focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    Call {siteConfig.phones[0].label}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Want a quotation for a product?"
        description="Tell us the product and your load details. We will confirm the exact model, brand and price in a clear quotation — no obligation."
      />
    </>
  );
}
