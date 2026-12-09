"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  BatteryCharging,
  Check,
  Home,
  PlugZap,
  Sun,
} from "lucide-react";

import { products, siteImages, systemTypes } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

gsap.registerPlugin(useGSAP);

const flowById: Record<string, { solar: boolean; battery: boolean; grid: boolean }> = {
  "on-grid": { solar: true, battery: false, grid: true },
  "off-grid": { solar: true, battery: true, grid: false },
  hybrid: { solar: true, battery: true, grid: true },
};

/** Real client photos from constants, matched to each system type. */
const imageById: Record<string, { src: string; alt: string }> = {
  "on-grid": { src: siteImages.systemsHero, alt: siteImages.systemsHeroAlt },
  "off-grid": {
    src: products.find((product) => product.id === "batteries")?.image ?? siteImages.systemsHero,
    alt: products.find((product) => product.id === "batteries")?.imageAlt ?? siteImages.systemsHeroAlt,
  },
  hybrid: { src: siteImages.faqHero, alt: siteImages.faqHeroAlt },
};

const SystemsPreview = () => {
  const [activeId, setActiveId] = useState(systemTypes[2].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    systemTypes.findIndex((system) => system.id === activeId),
    0,
  );
  const active = systemTypes[activeIndex];
  const flow = flowById[active.id];

  /** Move the sliding pill indicator under the active tab. */
  const moveIndicator = useCallback((animate: boolean) => {
    const tab = tabRefs.current[activeIndex];
    const indicator = indicatorRef.current;
    if (!tab || !indicator) return;
    const vars = {
      x: tab.offsetLeft,
      y: tab.offsetTop,
      width: tab.offsetWidth,
      height: tab.offsetHeight,
    };
    if (animate) {
      gsap.to(indicator, { ...vars, duration: 0.45, ease: "power3.out" });
    } else {
      gsap.set(indicator, vars);
    }
  }, [activeIndex]);

  useEffect(() => {
    moveIndicator(true);
    const onResize = () => moveIndicator(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [moveIndicator]);

  // Panel content + image crossfade on tab change.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-system-copy]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        );
        gsap.fromTo(
          "[data-flow-node]",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.08 },
        );
      });
      return () => mm.revert();
    },
    { scope: panelRef, dependencies: [activeId] },
  );

  // Crossfade stacked system photos.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-system-image]")
          .forEach((el) => {
            const isActive = el.dataset.systemImage === activeId;
            gsap.to(el, {
              autoAlpha: isActive ? 1 : 0,
              scale: isActive ? 1 : 1.04,
              duration: 0.7,
              ease: "power2.out",
            });
          });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-system-image]")
          .forEach((el) => {
            gsap.set(el, {
              autoAlpha: el.dataset.systemImage === activeId ? 1 : 0,
              scale: 1,
            });
          });
      });
      return () => mm.revert();
    },
    { scope: panelRef, dependencies: [activeId] },
  );

  const onTabKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next =
      (activeIndex + direction + systemTypes.length) % systemTypes.length;
    setActiveId(systemTypes[next].id);
    tabRefs.current[next]?.focus();
  };

  const flowNodes = [
    { key: "solar", label: "Solar Panels", icon: Sun, on: flow.solar, iconClass: "text-solar" },
    { key: "battery", label: "Batteries", icon: BatteryCharging, on: flow.battery, iconClass: "text-accent" },
    { key: "grid", label: "Utility Grid", icon: PlugZap, on: flow.grid, iconClass: "text-accent" },
  ];

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 h-80 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Solar Systems"
            title={
              <>
                On-grid, off-grid or hybrid —{" "}
                <span className="text-gradient-solar">we fit the system to you</span>
              </>
            }
            description="Tap a system type to see how power flows through it, then talk to us about your load and load-shedding pattern."
          />
        </Reveal>

        <Reveal className="mt-6 2xl:mt-12">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Solar system types"
            onKeyDown={onTabKeyDown}
            className="relative mx-auto flex max-w-xl flex-col gap-1 rounded-3xl border border-white/12 bg-white/5 p-2 backdrop-blur sm:flex-row sm:rounded-full"
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="absolute top-0 left-0 rounded-full bg-primary shadow-[0_12px_28px_-12px_var(--color-primary)]"
              style={{ width: 0, height: 0 }}
            />
            {systemTypes.map((system, index) => (
              <button
                key={system.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`system-tab-${system.id}`}
                role="tab"
                aria-selected={activeId === system.id}
                aria-controls="system-panel"
                tabIndex={activeId === system.id ? 0 : -1}
                onClick={() => setActiveId(system.id)}
                className={cn(
                  "relative z-10 min-h-11 flex-1 rounded-full px-3 2xl:px-5 py-2 2xl:py-3 text-sm font-bold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  activeId === system.id
                    ? "text-white"
                    : "text-white/70 hover:text-white",
                )}
              >
                {system.title}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          ref={panelRef}
          id="system-panel"
          role="tabpanel"
          aria-labelledby={`system-tab-${active.id}`}
          className="mx-auto mt-6 2xl:mt-10 grid max-w-6xl grid-cols-1 items-center gap-8 lg:gap-10 rounded-[2rem] border border-white/12 bg-white/5 px-4 sm:px-10 py-6 shadow-[0_35px_80px_-40px_rgb(0_0_0/0.7)] backdrop-blur-xl 2xl:p-10 lg:grid-cols-2 2xl:max-w-7xl"
        >
          <div data-system-copy className="min-w-0">
            <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">
              {active.tagline}
            </p>
            <h3 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              {active.title}
            </h3>
            <p className="mt-3 leading-relaxed text-white/70">{active.summary}</p>
            <ul className="mt-6 space-y-2.5">
              {active.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-white/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {active.bestFor.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>
            <Button asChild className="mt-7">
              <Link href="/solar-systems">
                Compare All Systems
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="min-w-0 space-y-5 scale-100 lg:scale-90 2xl:scale-100">
            {/* Crossfading system photo */}
            <div className="relative aspect-[10/7] sm:aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
              {systemTypes.map((system) => {
                const photo = imageById[system.id];
                const isActive = system.id === activeId;
                return (
                  <div
                    key={system.id}
                    data-system-image={system.id}
                    aria-hidden={!isActive}
                    className="absolute inset-0"
                  >
                    <Image
                      src={photo.src}
                      alt={isActive ? photo.alt : ""}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-ink/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
                {active.title}
              </p>
            </div>

            {/* Power-flow diagram */}
            <div aria-hidden="true" className="rounded-3xl border border-white/10 bg-deep/60 p-4 sm:p-6">
              <div className="flex flex-col items-stretch sm:flex-row sm:justify-between gap-0 sm:gap-2">
                {flowNodes.map((node, index) => (
                  <div
                    key={node.key}
                    className="flex min-w-0 flex-col items-center sm:flex-1 sm:flex-row sm:gap-2"
                  >
                    <div
                      data-flow-node
                      className={cn(
                        "flex w-full min-w-0 flex-row items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all duration-500",
                        "sm:flex-1 sm:flex-col sm:justify-center sm:gap-2 sm:px-2 sm:py-4 sm:text-center",
                        node.on
                          ? "border-accent/50 bg-primary/20 text-white shadow-[0_14px_30px_-18px_var(--color-primary)]"
                          : "border-white/10 bg-white/3 text-white/35",
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:flex-col sm:gap-2">
                        <node.icon className={cn("size-6 shrink-0", node.on && node.iconClass)} />
                        <span className="text-[10px] font-bold tracking-wide uppercase sm:text-[0.65rem]">
                          {node.label}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold tracking-wide uppercase",
                          node.on ? "bg-accent/20 text-accent" : "bg-white/5 text-white/35",
                        )}
                      >
                        {node.on ? "Connected" : "Not used"}
                      </span>
                    </div>

                    {index < flowNodes.length - 1 && (
                      <span
                        className={cn(
                          "h-3 w-1 shrink-0 rounded-full sm:h-1 sm:w-5",
                          node.on
                            ? "bg-gradient-to-b from-primary to-accent sm:bg-gradient-to-r"
                            : "bg-white/15",
                        )}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div
                className="mx-auto mt-4 h-6 w-1 rounded-full bg-gradient-to-b from-accent/70 to-accent/10"
                aria-hidden="true"
              />
              <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs sm:text-sm font-semibold text-white/85">
                <Home className="size-4 shrink-0 text-accent" />
                Your home, shop or factory stays powered
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemsPreview;
