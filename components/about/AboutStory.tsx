"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Building2, Check, Home, Sun, Wrench } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { siteImages } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const checklist = [
  "Residential, commercial & industrial solar systems",
  "On-grid, off-grid and hybrid system design",
  "Solar panels, inverters and batteries",
  "Custom steel mounting structures",
  "Electrical parts, equipment & accessories",
  "Electronics parts and components",
  "Installation, maintenance and repair",
  "Service across Pakistan, including KP",
];

/** Facts taken from the client brief only — no invented statistics. */
const statChips = [
  { icon: Sun, label: "Solar · Electrical · Electronics" },
  { icon: Home, label: "Residential, commercial & industrial" },
  { icon: Wrench, label: "On-grid · Off-grid · Hybrid" },
  { icon: Building2, label: "Serving across Pakistan, incl. KP" },
];

const AboutStory = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]")
          .forEach((element) => {
            const amount = Number(element.dataset.parallax ?? 5);
            gsap.fromTo(
              element,
              { yPercent: -amount },
              {
                yPercent: amount,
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
      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28 2xl:py-32">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div
              data-parallax-wrap
              className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-35px_rgb(0_51_122/0.55)]"
            >
              <div data-parallax="5" className="absolute inset-0 scale-[1.14]">
                <Image
                  src={siteImages.aboutHero}
                  alt={siteImages.aboutHeroAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-4 py-2 text-xs font-bold tracking-wide text-white uppercase backdrop-blur">
                Bara Bazar, KP — serving across Pakistan
              </p>
            </div>

            <div
              data-parallax-wrap
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_24px_55px_-30px_rgb(0_51_122/0.5)] sm:aspect-[4/3] lg:aspect-[4/5]"
            >
              <div data-parallax="7" className="absolute inset-0 scale-[1.16]">
                <Image
                  src={siteImages.whyUs}
                  alt={siteImages.whyUsAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-4 bottom-4 left-4">
                <p className="font-display text-base leading-tight font-bold text-white sm:text-lg">
                  {siteConfig.owner}
                </p>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-white/70 uppercase">
                  Owner, NRCS Solar System
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-5">
              <div
                data-parallax-wrap
                className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_24px_55px_-32px_rgb(0_51_122/0.5)]"
              >
                <div data-parallax="6" className="absolute inset-0 scale-[1.15]">
                  <Image
                    src={siteImages.showroom}
                    alt={siteImages.showroomAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div
                data-parallax-wrap
                className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_24px_55px_-32px_rgb(0_51_122/0.5)]"
              >
                <div data-parallax="8" className="absolute inset-0 scale-[1.17]">
                  <Image
                    src={siteImages.warehouse}
                    alt={siteImages.warehouseAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
              <span
                className="inline-block h-px w-8 bg-primary"
                aria-hidden="true"
              />
              Our Story
            </p>
            <h2 className="font-display text-3xl leading-tight font-bold text-balance text-foreground sm:text-4xl xl:text-[2.75rem]">
              A local solar team with{" "}
              <span className="text-gradient-solar">nationwide reach</span>
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground sm:text-lg">
              NRCS Solar System is a Bara Bazar based business led by{" "}
              <strong className="font-semibold text-foreground">
                Nazir Muhammad
              </strong>
              , serving homes, shops, offices and industry with complete solar
              solutions — and the electrical and electronics products that keep
              them running.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From our shop at Adnan Market near HBL Bank, our team designs,
              supplies and installs solar systems across Khyber Pakhtunkhwa
              and throughout Pakistan: rooftop systems for homes, larger
              plants for commercial and industrial customers, custom steel
              structures, solar water pumping, and the maintenance and repair
              support that keeps every system producing.
            </p>
          </Reveal>

          <Reveal stagger className="mt-8">
            <ul className="flex flex-wrap gap-2.5">
              {statChips.map((chip) => (
                <li
                  key={chip.label}
                  data-reveal-item
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-sand px-4 py-2 text-sm font-semibold text-foreground"
                >
                  <chip.icon
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {chip.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal stagger className="mt-8">
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  data-reveal-item
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground/85"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
