"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";

import { comparisonRows, systemTypes } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

gsap.registerPlugin(useGSAP);

const SystemDetails = () => {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const system = systemTypes[active];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panelRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        );
      });

      return () => mm.revert();
    },
    { dependencies: [active] },
  );

  const onTabKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    setActive(
      (current) =>
        (current + direction + systemTypes.length) % systemTypes.length,
    );
  };

  return (
    <section className="bg-background">
      <div className="container-x py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="System Types"
            title={
              <>
                Three ways to go solar —{" "}
                <span className="text-gradient-solar">
                  one right answer for you
                </span>
              </>
            }
            description="The right choice depends on your grid reliability, load-shedding pattern and budget. Here is how they compare."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div
            role="tablist"
            aria-label="Solar system types"
            onKeyDown={onTabKeyDown}
            className="relative mx-auto grid max-w-2xl grid-cols-3 rounded-full border border-border bg-sand p-1.5"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-full bg-primary shadow-[0_10px_24px_-10px_rgb(0_96_192/0.8)] transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${active * 100}%)` }}
            />
            {systemTypes.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`system-tab-${item.id}`}
                aria-selected={index === active}
                aria-controls={`system-panel-${item.id}`}
                tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "font-display relative z-10 min-h-11 rounded-full px-2 py-2.5 text-sm font-bold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none sm:text-base",
                  index === active
                    ? "text-white"
                    : "text-muted-foreground hover:text-primary",
                )}
              >
                {item.title.replace(" Solar", "")}
              </button>
            ))}
          </div>

          <div
            ref={panelRef}
            role="tabpanel"
            id={`system-panel-${system.id}`}
            aria-labelledby={`system-tab-${system.id}`}
            className="mt-8 overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_24px_55px_-35px_rgb(0_51_122/0.5)]"
          >
            <div className="grid lg:grid-cols-[1.2fr_1fr]">
              <div className="p-7 sm:p-10">
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  {system.tagline}
                </p>
                <h3 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                  {system.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">
                  {system.summary}
                </p>
                <p className="mt-6 text-sm font-semibold text-foreground">
                  Best for
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {system.bestFor.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-sand px-3.5 py-1.5 text-sm font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/contact">
                      Ask About {system.title}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Link
                    href="#estimator"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Estimate Your Load
                  </Link>
                </div>
              </div>

              <div className="relative overflow-hidden bg-ink p-7 sm:p-10">
                <div
                  className="bg-panel-grid absolute inset-0"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">
                    Why customers choose it
                  </p>
                  <ul className="mt-5 space-y-4">
                    {system.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base text-white/85"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/20 text-accent">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <p className="mb-3 text-sm font-semibold text-muted-foreground sm:hidden">
            Scroll sideways to compare all three systems →
          </p>
          <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-[0_18px_45px_-32px_rgb(0_51_122/0.5)]">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <caption className="sr-only">
                Comparison of on-grid, off-grid and hybrid solar systems
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  <th
                    scope="col"
                    className="font-display sticky left-0 z-10 bg-ink px-5 py-4 font-bold whitespace-nowrap sm:px-6"
                  >
                    Compare
                  </th>
                  <th scope="col" className="font-display px-5 py-4 font-bold sm:px-6">
                    On-Grid
                  </th>
                  <th scope="col" className="font-display px-5 py-4 font-bold sm:px-6">
                    Off-Grid
                  </th>
                  <th scope="col" className="font-display px-5 py-4 font-bold sm:px-6">
                    Hybrid
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => {
                  const rowBg = index % 2 === 0 ? "bg-card" : "bg-sand";
                  return (
                    <tr key={row.feature} className={rowBg}>
                      <th
                        scope="row"
                        className={cn(
                          "sticky left-0 z-10 px-5 py-4 font-semibold whitespace-nowrap text-foreground shadow-[6px_0_12px_-8px_rgb(0_51_122/0.35)] sm:px-6",
                          rowBg,
                        )}
                      >
                        {row.feature}
                      </th>
                      <td className="px-5 py-4 text-muted-foreground sm:px-6">
                        {row.onGrid}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground sm:px-6">
                        {row.offGrid}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground sm:px-6">
                        {row.hybrid}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SystemDetails;
