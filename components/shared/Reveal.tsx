"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical distance (px) the element travels from. */
  y?: number;
  delay?: number;
  /** Stagger direct children marked with data-reveal-item. */
  stagger?: boolean;
}

/**
 * Scroll reveal wrapper. Content is visible by default in the markup (no
 * opacity-0 classes); GSAP sets the hidden start state only when the user
 * allows motion, and a timeout fallback force-reveals anything that is in
 * the viewport but still hidden if ScrollTrigger stalls.
 */
const Reveal = ({
  children,
  className,
  y = 36,
  delay = 0,
  stagger = false,
}: RevealProps) => {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const items = stagger
        ? gsap.utils.toArray<HTMLElement>("[data-reveal-item]", root)
        : [];
      const targets: HTMLElement[] = items.length > 0 ? items : [root];

      const mm = gsap.matchMedia();
      let fallbackTimer: number | undefined;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          targets,
          { y, autoAlpha: 0, filter: "blur(6px)" },
          {
            y: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 0.9,
            delay,
            ease: "power3.out",
            stagger: targets.length > 1 ? 0.08 : 0,
            clearProps: "filter",
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              once: true,
            },
          },
        );

        // Safety net: if ScrollTrigger stalls and an in-viewport target is
        // still hidden after a few seconds, reveal it without animation.
        fallbackTimer = window.setTimeout(() => {
          const rect = root.getBoundingClientRect();
          const inViewport =
            rect.top < window.innerHeight && rect.bottom > 0;
          const stillHidden = targets.some(
            (target) =>
              Number.parseFloat(getComputedStyle(target).opacity) < 0.05,
          );
          if (inViewport && stillHidden) {
            gsap.set(targets, {
              clearProps: "transform,filter",
              autoAlpha: 1,
              y: 0,
            });
          }
        }, 3000);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { clearProps: "all", autoAlpha: 1 });
      });

      return () => {
        if (fallbackTimer !== undefined) {
          window.clearTimeout(fallbackTimer);
        }
        mm.revert();
      };
    },
    { scope, dependencies: [stagger, y, delay] },
  );

  return (
    <div ref={scope} className={cn(className)}>
      {children}
    </div>
  );
};

export default Reveal;
