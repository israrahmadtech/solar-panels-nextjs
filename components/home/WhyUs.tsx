"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { siteImages } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reasons = [
  {
    title: "Sized to your real load",
    summary:
      "We size systems from your bill and appliances, not from guesswork — so you pay for the power you actually need.",
  },
  {
    title: "Local team, nationwide service",
    summary:
      "Based in Bara Bazar, Khyber Pakhtunkhwa, serving customers throughout Pakistan with a local team's accountability.",
  },
  {
    title: "Support after installation",
    summary:
      "Installation is only the start. We provide maintenance and repair, with electrical and electronics parts under the same roof.",
  },
  {
    title: "Complete, honest guidance",
    summary:
      "Solar, electrical and electronics in one place — one team to advise, supply, install and support your system.",
  },
];

interface WhyUsProps {
  image: string;
  imageAlt: string;
}

const WhyUs = ({ image, imageAlt }: WhyUsProps) => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Parallax layers at different speeds.
        gsap.to("[data-parallax-main]", {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to("[data-parallax-card]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to("[data-parallax-badge]", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-parallax-main], [data-parallax-card], [data-parallax-badge]", {
          clearProps: "all",
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="overflow-hidden bg-background">
      <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28 2xl:py-32">
        {/* Image collage with parallax layers */}
        <Reveal className="relative">
          <div className="relative scale-100 lg:scale-90 2xl:scale-100">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-35px_rgb(0_51_122/0.55)] sm:aspect-[5/4] lg:aspect-[4/5]">
              <div data-parallax-main className="absolute -inset-y-[7%] inset-x-0">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/15 bg-ink/70 p-5 backdrop-blur-xl sm:right-auto sm:max-w-sm">
                <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">
                  NRCS Solar System
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  Your trusted partner for solar, electrical &amp; electronics
                  solutions — quality products, best services, nationwide
                  coverage.
                </p>
              </div>
            </div>

            {/* Secondary showroom photo, overlapping */}
            <div
              data-parallax-card
              className="absolute -right-2 -bottom-8 hidden w-52 overflow-hidden rounded-3xl border-4 border-background shadow-[0_25px_50px_-25px_rgb(0_51_122/0.6)] sm:block lg:-right-6 lg:w-64"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={siteImages.showroom}
                  alt={siteImages.showroomAlt}
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
            </div>

            <div
              data-parallax-badge
              className="absolute -top-5 right-4 rounded-2xl bg-deep px-5 py-4 text-white shadow-[0_20px_40px_-18px_var(--color-deep)] animate-float-slow sm:-right-3"
              aria-hidden="true"
            >
              <p className="font-display text-2xl leading-none font-extrabold">
                Solar
              </p>
              <p className="mt-1 text-xs font-bold tracking-wide text-accent uppercase">
                Electrical • Electronics
              </p>
            </div>
          </div>
        </Reveal>

        <div className="">
          <Reveal>
            <p className="mb-2 2xl:mb-4 inline-flex items-center gap-2 text-[11px] 2xl:text-xs font-bold tracking-[0.22em] text-primary uppercase">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Why Choose NRCS
            </p>
            <h2 className="font-display text-3xl leading-tight font-bold text-balance text-foreground lg:text-4xl 2xl:text-5xl">
              A local team that treats your system{" "}
              <span className="text-gradient-solar">like our own</span>
            </h2>
            <p className="mt-2 2xl:mt-4 max-w-xl text-base leading-relaxed text-muted-foreground 2xl:text-lg">
              From the first survey to years of after-support, one accountable
              team handles your panels, inverter, batteries, wiring and parts.
            </p>
          </Reveal>

          <Reveal stagger className="mt-6 2xl:mt-9">
            <ul className="space-y-3">
              {reasons.map((reason) => (
                <li
                  key={reason.title}
                  data-reveal-item
                  className="flex items-start gap-4 rounded-3xl border border-border bg-card p-4 2xl:p-5 shadow-[0_16px_40px_-30px_rgb(0_51_122/0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(0_96_192/0.45)]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="font-display block text-base font-bold text-foreground">
                      {reason.title}
                    </span>
                    <span className="2xl:mt-1 block text-xs 2xl:text-sm leading-relaxed text-muted-foreground">
                      {reason.summary}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-4 2xl:mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild size="lg">
              <Link href="/about">
                More About NRCS
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={siteConfig.phones[0].href}>
                <Phone aria-hidden="true" />
                Call {siteConfig.phones[0].label}
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
