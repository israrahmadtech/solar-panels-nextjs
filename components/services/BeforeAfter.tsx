import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { siteImages } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const BeforeAfter = () => {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Structure to Switch-On"
            title={
              <>
                We build the structure,{" "}
                <span className="text-gradient-solar">then the system</span>
              </>
            }
            description="Our team fabricates and installs the steel mounting structure first, then fits, wires and commissions the panels — one team, start to finish."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
            <figure
              data-reveal-item
              className="relative overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(10_30_46/0.55)]"
            >
              <div className="relative aspect-[4/3] h-full">
                <Image
                  src={siteImages.structureBefore}
                  alt={siteImages.structureBeforeAlt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-4 py-2 text-xs font-bold tracking-wide text-white uppercase backdrop-blur">
                  Step 1 — Steel structure
                </figcaption>
              </div>
            </figure>

            <div
              className="grid place-items-center"
              aria-hidden="true"
            >
              <span className="grid h-12 w-12 rotate-90 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg md:rotate-0">
                <ArrowRight className="size-5" />
              </span>
            </div>

            <figure
              data-reveal-item
              className="relative overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(10_30_46/0.55)]"
            >
              <div className="relative aspect-[4/3] h-full">
                <Image
                  src={siteImages.structureAfter}
                  alt={siteImages.structureAfterAlt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-wide text-primary-foreground uppercase">
                  Step 2 — Panels fitted &amp; live
                </figcaption>
              </div>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default BeforeAfter;
