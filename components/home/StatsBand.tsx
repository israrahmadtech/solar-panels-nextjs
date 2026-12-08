"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Counters are derived only from facts in the client brief:
 * customer segments, system types, service lines and product families.
 * No invented statistics.
 */
const stats = [
  { value: 4, label: "Customer segments", detail: "Home, office, commercial & industrial" },
  { value: 3, label: "System types", detail: "On-grid, off-grid & hybrid" },
  { value: 6, label: "Core service lines", detail: "Solar, electrical, electronics & support" },
  { value: 2, label: "Product families", detail: "Electrical & electronics ranges" },
];

const StatsBand = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          const target = Number(el.dataset.counter ?? "0");
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scope.current,
              start: "top 85%",
              once: true,
            },
            onStart: () => {
              el.textContent = "0";
            },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.value));
            },
            onComplete: () => {
              el.textContent = String(target);
            },
          });
        });

        gsap.fromTo(
          "[data-stat-item]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: scope.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          el.textContent = el.dataset.counter ?? "0";
        });
        gsap.set("[data-stat-item]", { clearProps: "all", opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      className="relative overflow-hidden bg-gradient-to-br from-deep via-primary to-accent"
      aria-label="NRCS Solar System at a glance"
    >
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              data-stat-item
              className="relative px-2 text-center sm:px-6 lg:border-l lg:border-white/15 lg:first:border-l-0"
            >
              <p className="font-display text-6xl font-extrabold text-white tabular-nums sm:text-7xl 2xl:text-8xl">
                <span data-counter={stat.value}>{stat.value}</span>
              </p>
              <span
                className="mx-auto mt-3 block h-1 w-10 rounded-full bg-solar"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-bold tracking-wide text-white uppercase">
                {stat.label}
              </p>
              <p className="mx-auto mt-1 max-w-[16rem] text-sm text-white/70">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBand;
