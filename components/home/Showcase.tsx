"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Facebook, MapPin } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ShowcaseItem {
  title: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
}

interface ShowcaseProps {
  items: ShowcaseItem[];
}

const Showcase = ({ items }: ShowcaseProps) => {
  const scope = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  // Horizontal pinned mode only on lg+ with motion allowed; otherwise a
  // plain responsive grid (also the no-JS / reduced-motion layout).
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setHorizontal(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!horizontal) return;
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const getAmount = () =>
        Math.max(track.scrollWidth - viewport.clientWidth, 0);

      const tween = gsap.to(track, {
        x: () => -getAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: () => `+=${getAmount()}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    },
    { scope, dependencies: [horizontal] },
  );

  const socialCard = (
    <div
      className={cn(
        "flex flex-col justify-center rounded-3xl border border-border bg-sand p-6 sm:p-8",
        horizontal
          ? "w-[24rem] shrink-0 xl:w-[28rem] 2xl:w-[32rem]"
          : "sm:col-span-2 lg:col-span-1",
      )}
    >
      <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
        See More Work
      </p>
      <h3 className="font-display mt-3 text-2xl font-bold text-foreground">
        Installation videos &amp; updates
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        See more installation videos and updates on our Facebook page, and
        find us on Google for directions and customer feedback.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={siteConfig.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-deep px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary"
        >
          <Facebook className="size-4" aria-hidden="true" />
          Facebook
        </a>
        <a
          href={siteConfig.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Find us on Google
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <section ref={scope} className="overflow-hidden bg-background">
      <div
        className={cn(
          "container-x pt-15 lg:pt-20 2xl:pt-32",
          horizontal ? "pb-10" : "pb-20 lg:pb-28 2xl:pb-32",
        )}
      >
        <Reveal>
          <SectionHeading
            eyebrow="Recent Work"
            title={
              <>
                Real installations,{" "}
                <span className="text-gradient-solar">real local work</span>
              </>
            }
            description="A look at the kind of projects NRCS Solar System delivers — from rooftop structures in Bara Bazar to solar water pumping for farms."
          />
        </Reveal>
        {horizontal && (
          <p className="mt-6 flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] text-muted-foreground uppercase">
            Keep scrolling
            <ArrowRight className="size-4 text-primary" aria-hidden="true" />
          </p>
        )}
      </div>

      <div ref={viewportRef} className="relative overflow-hidden">
        <div
          ref={trackRef}
          className={cn(
            horizontal
              ? "flex w-max items-stretch gap-6 pr-8 pb-10 pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] 2xl:pl-[max(2rem,calc((100vw_-_88rem)/2_+_2rem))]"
              : "container-x grid gap-6 pb-0 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8",
          )}
        >
          {items.map((item) => (
            <article
              key={item.title}
              className={cn(
                "group relative overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(0_51_122/0.55)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-28px_rgb(0_96_192/0.55)]",
                horizontal && "w-[24rem] shrink-0 xl:w-[28rem] 2xl:w-[32rem]",
              )}
            >
              <div
                className={cn(
                  "relative",
                  horizontal
                    ? "aspect-[16/11] max-h-[54vh] w-full"
                    : "aspect-[4/5] sm:aspect-[3/4]",
                )}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    horizontal
                      ? "(min-width: 1536px) 512px, 448px"
                      : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-deep/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-0 bottom-0 left-0 p-6">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-accent uppercase">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {item.location}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {item.summary}
                  </p>
                </div>
              </div>
            </article>
          ))}
          {socialCard}
        </div>
      </div>

      {horizontal && (
        <div className="container-x pb-16" aria-hidden="true">
          <div className="h-1 overflow-hidden rounded-full bg-primary/15">
            <div
              ref={progressRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-primary via-accent to-solar"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Showcase;
