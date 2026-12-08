"use client";

import { useRef, useState } from "react";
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

import { systemTypes } from "@/lib/constants";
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

const SystemsPreview = () => {
  const [activeId, setActiveId] = useState(systemTypes[2].id);
  const panelRef = useRef<HTMLDivElement>(null);

  const active =
    systemTypes.find((system) => system.id === activeId) ?? systemTypes[0];
  const flow = flowById[active.id];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panelRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activeId] },
  );

  const flowNodes = [
    { key: "solar", label: "Solar Panels", icon: Sun, on: flow.solar },
    { key: "battery", label: "Batteries", icon: BatteryCharging, on: flow.battery },
    { key: "grid", label: "Utility Grid", icon: PlugZap, on: flow.grid },
  ];

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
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

        <Reveal className="mt-12">
          <div
            role="tablist"
            aria-label="Solar system types"
            className="mx-auto flex max-w-xl flex-col gap-2 rounded-3xl border border-white/12 bg-white/5 p-2 backdrop-blur sm:flex-row sm:rounded-full"
          >
            {systemTypes.map((system) => (
              <button
                key={system.id}
                role="tab"
                aria-selected={activeId === system.id}
                onClick={() => setActiveId(system.id)}
                className={cn(
                  "flex-1 rounded-full px-5 py-3 text-sm font-bold whitespace-nowrap transition-all duration-300",
                  activeId === system.id
                    ? "bg-primary text-primary-foreground shadow-[0_12px_28px_-12px_var(--color-primary)]"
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
          className="mx-auto mt-10 grid max-w-5xl items-center gap-10 rounded-[2rem] border border-white/12 bg-white/5 p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-2"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
              {active.tagline}
            </p>
            <h3 className="font-display mt-3 text-3xl font-bold text-white">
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
            <p className="mt-6 text-sm font-semibold text-white/60">
              Best for: {active.bestFor.join(" • ")}
            </p>
            <Button asChild className="mt-7">
              <Link href="/solar-systems">
                Compare All Systems
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div aria-hidden="true" className="rounded-3xl bg-ink-soft/80 p-6">
            <div className="flex items-center justify-between gap-2">
              {flowNodes.map((node, index) => (
                <div key={node.key} className="flex flex-1 items-center gap-2">
                  <div
                    className={cn(
                      "flex flex-1 flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-center transition-all duration-500",
                      node.on
                        ? "border-primary/60 bg-primary/15 text-white"
                        : "border-white/10 bg-white/3 text-white/35",
                    )}
                  >
                    <node.icon
                      className={cn("size-6", node.on && "text-primary")}
                    />
                    <span className="text-[0.65rem] font-bold tracking-wide uppercase">
                      {node.label}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[0.6rem] font-bold tracking-wide uppercase",
                        node.on
                          ? "bg-accent/20 text-accent"
                          : "bg-white/5 text-white/35",
                      )}
                    >
                      {node.on ? "Connected" : "Not used"}
                    </span>
                  </div>
                  {index < flowNodes.length - 1 && (
                    <span
                      className={cn(
                        "h-0.5 w-3 shrink-0 rounded-full sm:w-5",
                        node.on ? "bg-primary" : "bg-white/15",
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85">
              <Home className="size-4 text-primary" />
              Your home, shop or factory stays powered
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemsPreview;
