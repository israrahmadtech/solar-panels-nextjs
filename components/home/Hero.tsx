"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  MapPin,
  Phone,
  Send,
  Sun,
} from "lucide-react";

import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  image: string;
  imageAlt: string;
}

/** Brief-derived facts only — no invented claims. */
const trustChips = [
  { icon: Building2, label: "Residential · Commercial · Industrial" },
  { icon: Sun, label: "On-grid / Off-grid / Hybrid" },
  { icon: MapPin, label: "Serving across Pakistan" },
  { icon: MapPin, label: "Bara Bazar, KP" },
];

const Hero = ({ image, imageAlt }: HeroProps) => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        timeline
          .fromTo(
            "[data-hero-image]",
            { scale: 1.14 },
            { scale: 1.05, duration: 1.8, ease: "power2.out" },
            0,
          )
          .fromTo(
            "[data-hero-badge]",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            0.1,
          )
          .fromTo(
            "[data-hero-line]",
            { y: 56, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, stagger: 0.13 },
            0.22,
          )
          .fromTo(
            "[data-hero-item]",
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
            0.55,
          )
          .fromTo(
            "[data-hero-chip]",
            { y: 18, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.09 },
            0.85,
          )
          .fromTo(
            "[data-hero-card]",
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85 },
            0.9,
          );

        // Safety net: never leave hero content hidden if the animation
        // ticker stalls (e.g. throttled frames on low-end devices).
        gsap.delayedCall(2.6, () => {
          gsap.set(
            "[data-hero-badge], [data-hero-line], [data-hero-item], [data-hero-chip], [data-hero-card]",
            { opacity: 1, y: 0, scale: 1, clearProps: "transform" },
          );
        });

        // Image parallax on scroll (small, scrubbed).
        gsap.to("[data-hero-image]", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Gentle float on the trust chips.
        gsap.to("[data-hero-chip]", {
          y: -5,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.35,
          delay: 2,
        });

        // Scroll cue: bob, then fade out once the visitor scrolls.
        gsap.to("[data-scroll-cue-icon]", {
          y: 6,
          duration: 0.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to("[data-scroll-cue]", {
          autoAlpha: 0,
          y: 10,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top-=80",
            end: "top top-=320",
            scrub: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          "[data-hero-badge], [data-hero-line], [data-hero-item], [data-hero-chip], [data-hero-card], [data-scroll-cue]",
          { clearProps: "all", opacity: 1 },
        );
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      className="relative flex min-h-[90vh] flex-col overflow-hidden bg-ink"
    >
      {/* Background photo + layered ink→deep overlays */}
      <div className="absolute inset-0" aria-hidden="true">
        <div data-hero-image className="absolute -inset-y-[6%] inset-x-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-deep/85 to-primary/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-deep/40" />
        <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-solar/10 blur-3xl" />
        <div className="bg-panel-grid absolute inset-0" />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center pt-[4.5rem] pb-24 sm:pt-13 lg:pt-10 lg:pb-18 2xl:pt-15 2xl:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div className="max-w-3xl xl:max-w-4xl 2xl:max-w-5xl">
            <p
              data-hero-badge
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] 2xl:text-xs font-bold tracking-wide text-white/85 backdrop-blur"
            >
              <MapPin className="size-3.5 text-accent" aria-hidden="true" />
              BARA BAZAR, KP — SERVING ACROSS PAKISTAN
            </p>

            <h1 className="font-display mt-4 2xl:mt-6 text-3xl leading-[1.02] font-extrabold text-white sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-[5.5rem]">
              <span data-hero-line className="block">
                Power your home
              </span>
              <span data-hero-line className="block">
                &amp; business with
              </span>
              <span data-hero-line className="text-gradient-solar block">
                the sun.
              </span>
            </h1>

            <p
              data-hero-item
              className="mt-4 2xl:mt-6 max-w-2xl text-sm lg:text-base leading-relaxed text-white/75 2xl:text-lg"
            >
              NRCS Solar System designs and installs complete solar solutions
              for homes, shops, offices and industry — plus electrical and
              electronics products, maintenance and repair, all under one roof.
            </p>

            <div
              data-hero-item
              className="mt-6 2xl:mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button asChild size="lg">
                <Link href="/contact">
                  <Send aria-hidden="true" />
                  Get a Free Quote
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/5 text-white hover:border-accent hover:text-accent"
              >
                <Link href="/solar-systems">
                  Explore Solar Systems
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <a
                href={siteConfig.phones[0].href}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-bold text-white/85 transition-colors hover:text-white"
              >
                <Phone className="size-4 text-accent" aria-hidden="true" />
                Call {siteConfig.phones[0].label}
              </a>
            </div>

            <ul
              className="mt-8 2xl:mt-10 flex flex-wrap gap-2.5"
              aria-label="What NRCS Solar System covers"
            >
              {trustChips.map((chip) => (
                <li
                  key={chip.label}
                  data-hero-chip
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-bold text-white/85 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.7)] backdrop-blur-md 2xl:text-sm"
                >
                  <chip.icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {chip.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Share-your-bill card (glassy) */}
          <div
            data-hero-card
            className="w-full max-w-md justify-self-start rounded-3xl border border-white/15 bg-white/10 p-6 shadow-[0_30px_70px_-30px_rgb(0_0_0/0.65)] backdrop-blur-xl sm:p-7 lg:justify-self-end"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">
              Start with your bill
            </p>
            <h2 className="font-display mt-2 text-lg 2xl:text-xl font-bold text-white">
              Get a system sized to your real load
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Share your recent electricity bill and load through our contact
              form. We size your system to your real load — panels, inverter
              and batteries matched to how you actually use power.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
              {["Recent bill", "Your load", "Your city"].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/75"
                >
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white transition-colors hover:text-accent"
            >
              Share your bill details
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-scroll-cue
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
        aria-hidden="true"
      >
        <span className="flex flex-col items-center gap-1 text-[0.65rem] font-bold tracking-[0.25em] text-white/60 uppercase">
          Scroll
          <ChevronDown data-scroll-cue-icon className="size-5 text-accent" />
        </span>
      </div>
    </section>
  );
};

export default Hero;
