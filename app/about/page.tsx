import type { Metadata } from "next";

import { siteImages } from "@/lib/constants";
import AboutStory from "@/components/about/AboutStory";
import ValuesGrid from "@/components/about/ValuesGrid";
import ProcessSection from "@/components/home/ProcessSection";
import StatsBand from "@/components/home/StatsBand";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NRCS Solar System is a Bara Bazar, Khyber Pakhtunkhwa business led by Nazir Muhammad, providing solar systems, electrical and electronics products, installation, maintenance and repair across Pakistan.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NRCS"
        title="Local roots. Nationwide solar service."
        description="From our shop in Bara Bazar, we design, supply and install solar systems for homes, businesses and industry — with the electrical and electronics support to keep them running."
        image={siteImages.aboutHero}
        imageAlt={siteImages.aboutHeroAlt}
        breadcrumb="About"
      />
      <AboutStory />
      <StatsBand />
      <ValuesGrid />
      <ProcessSection />
      <CtaBand
        title="Want to know what solar can do for your roof?"
        description="Share your electricity bill and load through our contact form and get honest, load-based guidance from our team — no obligation."
      />
    </>
  );
}
