import type { Metadata } from "next";

import { galleryImages, showcaseItems, siteImages } from "@/lib/constants";
import CtaBand from "@/components/shared/CtaBand";
import FaqPreview from "@/components/home/FaqPreview";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ProcessSection from "@/components/home/ProcessSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import Showcase from "@/components/home/Showcase";
import StatsBand from "@/components/home/StatsBand";
import SystemsPreview from "@/components/home/SystemsPreview";
import WhyUs from "@/components/home/WhyUs";

export const metadata: Metadata = {
  title: {
    absolute: "NRCS Solar System | Solar, Electrical & Electronics in Pakistan",
  },
  description:
    "NRCS Solar System installs residential, commercial and industrial solar systems across Pakistan — on-grid, off-grid and hybrid — plus panels, inverters, batteries, electrical and electronics products, maintenance and repair. Based in Bara Bazar, KP.",
};

export default function HomePage() {
  return (
    <>
      <Hero image={siteImages.hero} imageAlt={siteImages.heroAlt} />
      <Marquee />
      <StatsBand />
      <ServicesPreview />
      <SystemsPreview />
      <WhyUs image={siteImages.whyUs} imageAlt={siteImages.whyUsAlt} />
      <ProcessSection />
      <Showcase items={showcaseItems} />
      <Gallery images={galleryImages} />
      <FaqPreview />
      <CtaBand />
    </>
  );
}
