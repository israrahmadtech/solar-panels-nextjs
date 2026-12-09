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
      <div className="container-x py-20 lg:py-20 2xl:py-32">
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

        <Reveal stagger className="mt-6 2xl:mt-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 2xl:mt-12 flex flex-col items-center gap-4 text-center">
          <Button asChild size="lg">
            <Link href="/services">
              View All Services
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <p className="text-xs 2xl:text-sm text-muted-foreground">
            Not sure which service fits your load?{" "}
            <Link
              href="/contact"
              className="font-bold text-primary underline-offset-4 hover:underline"
            >
              Ask us for honest guidance
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesPreview;
