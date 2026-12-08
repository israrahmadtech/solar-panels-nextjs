"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Counters are derived only from facts in the client brief:
 * customer segments, system types, service lines and product families.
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
    <section ref={scope} className="bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            data-stat-item
            className="px-4 py-4 text-center sm:px-6"
          >
            <p className="font-display text-5xl font-extrabold text-ink">
              <span data-counter={stat.value}>{stat.value}</span>
            </p>
            <p className="mt-2 text-sm font-bold tracking-wide text-foreground uppercase">
              {stat.label}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBand;
