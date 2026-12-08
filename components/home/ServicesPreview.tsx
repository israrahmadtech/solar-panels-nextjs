import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { services } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import ServiceCard from "@/components/shared/ServiceCard";

const ServicesPreview = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Solar, electrical &amp; electronics —{" "}
                <span className="text-gradient-solar">one trusted team</span>
              </>
            }
            description="Complete solar systems, quality electrical and electronics products, and the installation and repair support to keep everything running."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <Button asChild size="lg" variant="dark">
            <Link href="/services">
              View All Services
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesPreview;
