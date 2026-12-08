"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Reveal from "@/components/shared/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumb: string;
}

const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumb,
}: PageHeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Gentle image parallax; skipped entirely under reduced motion.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!imageRef.current || !sectionRef.current) return;
        gsap.fromTo(
          imageRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-ink">
      {image && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            ref={imageRef}
            data-parallax
            className="relative -top-[8%] h-[116%] w-full will-change-transform"
          >
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-40"
            />
          </div>
        </div>
      )}
      {/* Layered brand overlay: ink → deep blue → transparent, plus a bottom fade. */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink via-deep/85 to-primary/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30"
        aria-hidden="true"
      />
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative pt-[4.5rem] pb-16 sm:pt-13 lg:pt-19 lg:pb-24 2xl:pt-27 2xl:pb-28">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/70 backdrop-blur"
          >
            <Link href="/" className="transition-colors hover:text-solar">
              Home
            </Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span className="text-solar">{breadcrumb}</span>
          </nav>
          <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-accent uppercase">
            <span
              className="inline-block size-1.5 rounded-full bg-solar"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
          <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-extrabold text-balance text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg lg:text-xl">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default PageHero;
