"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { whatsappLink } from "@/lib/config";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  image: string;
  imageAlt: string;
}

const trustPoints = [
  { icon: BadgeCheck, label: "Complete installation" },
  { icon: Wrench, label: "Maintenance & repair" },
  { icon: ShieldCheck, label: "Honest, load-based sizing" },
];

const Hero = ({ image, imageAlt }: HeroProps) => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .fromTo(
            "[data-hero-image]",
            { scale: 1.12 },
            { scale: 1, duration: 1.6, ease: "power2.out" },
            0,
          )
          .fromTo(
            "[data-hero-item]",
            { y: 42, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
            0.15,
          )
          .fromTo(
            "[data-hero-card]",
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            0.7,
          );

        // Safety net: never leave hero content hidden if the animation
        // ticker stalls (e.g. throttled frames on low-end devices).
        gsap.delayedCall(2.4, () => {
          gsap.set("[data-hero-item], [data-hero-card]", { opacity: 1, y: 0 });
        });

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
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-item], [data-hero-card]", {
          clearProps: "all",
          opacity: 1,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0" aria-hidden="true">
        <div data-hero-image className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
        <div className="bg-panel-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-44 pb-20 sm:px-6 lg:px-8 lg:pt-56 lg:pb-28">
        <div className="max-w-3xl">
          <p
            data-hero-item
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-wide text-white/85 backdrop-blur"
          >
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            BARA BAZAR, KP — SERVING ACROSS PAKISTAN
          </p>

          <h1
            data-hero-item
            className="font-display mt-6 text-4xl leading-[1.05] font-extrabold text-balance text-white sm:text-6xl lg:text-7xl"
          >
            Power your home &amp; business with{" "}
            <span className="text-gradient-solar">the sun.</span>
          </h1>

          <p
            data-hero-item
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            NRCS Solar System designs and installs complete solar solutions
            for homes, shops, offices and industry — plus electrical and
            electronics products, maintenance and repair, all under one roof.
          </p>

          <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a
                href={whatsappLink(
                  "Assalam-o-Alaikum, I want a quotation for a solar system. I can share my electricity bill.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Get a Free Quote
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/5 text-white hover:border-primary hover:text-primary"
            >
              <Link href="/solar-systems">
                Explore Solar Systems
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ul
            data-hero-item
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/80"
          >
            {trustPoints.map((point) => (
              <li key={point.label} className="inline-flex items-center gap-2">
                <point.icon className="size-4 text-primary" aria-hidden="true" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        <div
          data-hero-card
          className="mt-14 max-w-md rounded-3xl border border-white/12 bg-white/8 p-5 backdrop-blur-xl sm:p-6"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            Start with your bill
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Send us a recent electricity bill on WhatsApp. We size your system
            to your real load — panels, inverter and batteries matched to how
            you actually use power.
          </p>
          <a
            href={whatsappLink(
              "Assalam-o-Alaikum, I am sharing my electricity bill for a solar quotation.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-white"
          >
            Share your bill
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
