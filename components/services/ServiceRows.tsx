"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";

import { services } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ServiceRows = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger:
                    element.closest("[data-parallax-wrap]") ?? element,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="overflow-hidden bg-background">
      <div className="container-x space-y-16 py-20 sm:space-y-20 lg:space-y-28 lg:py-28 2xl:py-32">
        {services.map((service, index) => {
          const reversed = index % 2 === 1;

          return (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="grid scroll-mt-32 items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20"
              >
                <div
                  data-parallax-wrap
                  className={cn(
                    "group relative aspect-[16/11] overflow-hidden rounded-[2rem] shadow-[0_28px_60px_-35px_rgb(0_51_122/0.55)]",
                    reversed && "lg:order-2",
                  )}
                >
                  <div
                    data-parallax
                    className="absolute inset-0 scale-[1.16]"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10"
                    aria-hidden="true"
                  />
                  <span className="font-display absolute top-5 left-5 rounded-full bg-ink/85 px-4 py-2 text-xs font-bold tracking-[0.18em] text-white uppercase backdrop-blur">
                    {String(index + 1).padStart(2, "0")} — Service
                  </span>
                  <span
                    className="font-display absolute right-5 bottom-4 text-5xl font-extrabold text-white/25 select-none sm:text-6xl"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className={cn(reversed && "lg:order-1")}>
                  <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
                    <span
                      className="inline-block h-px w-8 bg-primary"
                      aria-hidden="true"
                    />
                    Service {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="font-display text-3xl font-bold text-balance text-foreground sm:text-4xl xl:text-[2.6rem] xl:leading-tight">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base text-foreground/85"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Button asChild size="lg">
                      <Link href="/contact">
                        Ask for a Quote
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceRows;
