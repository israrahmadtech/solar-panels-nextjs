"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { processSteps } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ProcessSection = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Horizontal progress line on lg+.
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-progress-x]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-process-track]",
                start: "top 75%",
                end: "bottom 45%",
                scrub: true,
              },
            },
          );
        },
      );

      // Vertical progress line below lg.
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-progress-y]",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-process-track]",
                start: "top 75%",
                end: "bottom 55%",
                scrub: true,
              },
            },
          );
        },
      );

      // Step cards + number badges stagger in.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-process-step]",
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.14,
            scrollTrigger: {
              trigger: "[data-process-track]",
              start: "top 82%",
              once: true,
            },
          },
        );
        gsap.delayedCall(3, () => {
          gsap.set("[data-process-step]", { opacity: 1, y: 0 });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-progress-x], [data-progress-y]", { scaleX: 1, scaleY: 1 });
        gsap.set("[data-process-step]", { clearProps: "all", opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="relative overflow-hidden bg-sand">
      <div className="bg-panel-grid-light absolute inset-0" aria-hidden="true" />
      <div className="container-x relative py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="How We Work"
            title={
              <>
                From first call to <span className="text-gradient-solar">switch-on</span>
              </>
            }
            description="A clear, honest process — so you always know what happens next, what it includes, and what your system will do for you."
          />
        </Reveal>

        <div data-process-track className="relative mt-16">
          {/* Progress tracks: vertical below lg, horizontal on lg+ */}
          <div
            className="absolute top-2 bottom-2 left-[27px] w-1 rounded-full bg-primary/15 lg:hidden"
            aria-hidden="true"
          >
            <div
              data-progress-y
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-primary via-accent to-solar"
            />
          </div>
          <div
            className="absolute top-[27px] right-[10%] left-[10%] hidden h-1 rounded-full bg-primary/15 lg:block"
            aria-hidden="true"
          >
            <div
              data-progress-x
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-primary via-accent to-solar"
            />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5 xl:gap-6">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                data-process-step
                className="group relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
              >
                <span className="font-display relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-primary bg-card text-lg font-extrabold text-deep shadow-[0_14px_30px_-16px_rgb(0_96_192/0.55)] transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-3xl border border-border bg-card p-6 shadow-[0_16px_40px_-30px_rgb(0_51_122/0.45)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_55px_-28px_rgb(0_96_192/0.5)] lg:mt-6 lg:w-full">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
