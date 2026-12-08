import type { Metadata } from "next";

import { siteImages } from "@/lib/constants";
import BeforeAfter from "@/components/services/BeforeAfter";
import ServiceRows from "@/components/services/ServiceRows";
import ProcessSection from "@/components/home/ProcessSection";
import FaqPreview from "@/components/home/FaqPreview";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Solar, electrical and electronics services from one team: residential, commercial and industrial solar systems, panels, inverters and batteries, custom mounting structures, installation, maintenance and repair across Pakistan.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Everything solar, electrical & electronics — one team"
        description="Complete solar systems, quality products and the installation and repair support behind them. Every service starts with honest, load-based advice."
        image={siteImages.servicesHero}
        imageAlt={siteImages.servicesHeroAlt}
        breadcrumb="Services"
      />
      <ServiceRows />
      <BeforeAfter />
      <ProcessSection />
      <FaqPreview />
      <CtaBand />
    </>
  );
}
