"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

import { siteImages } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BeforeAfter = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The finished array is wiped in as the pair scrolls into view.
        gsap.fromTo(
          "[data-after-panel]",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: "[data-compare]",
              start: "top 82%",
              end: "top 35%",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          "[data-compare-arrow]",
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.8)",
            scrollTrigger: {
              trigger: "[data-compare]",
              start: "top 55%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="bg-sand">
      <div className="container-x py-20 lg:py-28 2xl:py-32">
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

        <div
          data-compare
          className="mt-14 grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]"
        >
          <Reveal>
            <figure className="group relative h-full overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(0_51_122/0.55)]">
              <div className="relative aspect-[4/3] h-full min-h-64">
                <Image
                  src={siteImages.structureBefore}
                  alt={siteImages.structureBeforeAlt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-4 py-2 text-xs font-bold tracking-wide text-white uppercase backdrop-blur">
                  Step 1 — Steel structure
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <div className="grid place-items-center" aria-hidden="true">
            <span
              data-compare-arrow
              className="grid h-12 w-12 rotate-90 place-items-center rounded-full bg-primary text-white shadow-[0_14px_30px_-12px_rgb(0_96_192/0.7)] md:rotate-0"
            >
              <ArrowRight className="size-5" />
            </span>
          </div>

          <Reveal>
            <figure className="group relative h-full overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(0_51_122/0.55)]">
              <div
                data-after-panel
                className="relative aspect-[4/3] h-full min-h-64"
              >
                <Image
                  src={siteImages.structureAfter}
                  alt={siteImages.structureAfterAlt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-solar px-4 py-2 text-xs font-bold tracking-wide text-solar-foreground uppercase shadow-lg">
                  Step 2 — Panels fitted &amp; live
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
