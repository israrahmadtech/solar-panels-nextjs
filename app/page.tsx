import type { Metadata } from "next";

import { galleryImages, showcaseItems, siteImages } from "@/lib/constants";
import CtaBand from "@/components/shared/CtaBand";
import FaqPreview from "@/components/home/FaqPreview";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import PopularProducts from "@/components/home/PopularProducts";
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
      {/* 1. Hero — full-viewport intro with trust chips + bill card */}
      <Hero image={siteImages.hero} imageAlt={siteImages.heroAlt} />
      {/* 2. Service marquee (deep blue band) */}
      <Marquee />
      {/* 3. Brief-derived counters */}
      <StatsBand />
      {/* 4. What we do */}
      <ServicesPreview />
      {/* 5. Interactive on-grid / off-grid / hybrid explorer */}
      <SystemsPreview />
      {/* 6. Popular products strip linking to product pages */}
      <PopularProducts />
      {/* 7. Why choose NRCS (parallax collage + checklist) */}
      <WhyUs image={siteImages.whyUs} imageAlt={siteImages.whyUsAlt} />
      {/* 8. Five-step process with scroll-drawn progress line */}
      <ProcessSection />
      {/* 9. Recent work (pinned horizontal strip on lg+) */}
      <Showcase items={showcaseItems} />
      {/* 10. Photo gallery (masonry + lightbox) */}
      <Gallery images={galleryImages} />
      {/* 11. FAQ preview */}
      <FaqPreview />
      {/* 12. Closing call to action */}
      <CtaBand />
    </>
  );
}
