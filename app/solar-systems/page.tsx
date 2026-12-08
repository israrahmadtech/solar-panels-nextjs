import type { Metadata } from "next";

import { siteImages } from "@/lib/constants";
import SegmentsAndProducts from "@/components/solar-systems/SegmentsAndProducts";
import SizingEstimator from "@/components/solar-systems/SizingEstimator";
import SystemDetails from "@/components/solar-systems/SystemDetails";
import SystemsPreview from "@/components/home/SystemsPreview";
import ProcessSection from "@/components/home/ProcessSection";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Solar Systems",
  description:
    "Compare on-grid, off-grid and hybrid solar systems from NRCS Solar System. Systems for homes, shops, offices and industry across Pakistan, with panels, inverters and batteries matched to your load.",
};

export default function SolarSystemsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solar Systems"
        title="On-grid, off-grid or hybrid — fitted to your load"
        description="Whether you want lower bills, full independence from the grid, or backup through load-shedding, we design the system around how you actually use power."
        image={siteImages.systemsHero}
        imageAlt={siteImages.systemsHeroAlt}
        breadcrumb="Solar Systems"
      />
      <SystemsPreview />
      <SystemDetails />
      <SegmentsAndProducts />
      <SizingEstimator />
      <ProcessSection />
      <CtaBand
        title="Not sure which system fits your home or business?"
        description="Share your bill and load details through our contact form — we will recommend the right system type and size, with a clear quotation."
      />
    </>
  );
}
