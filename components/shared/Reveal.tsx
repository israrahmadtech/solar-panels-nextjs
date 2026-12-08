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
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (stagger) {
          gsap.fromTo(
            "[data-reveal-item]",
            { y, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: scope.current,
                start: "top 85%",
                once: true,
              },
            },
          );
        } else {
          gsap.fromTo(
            scope.current,
            { y, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay,
              ease: "power3.out",
              scrollTrigger: {
                trigger: scope.current,
                start: "top 88%",
                once: true,
              },
            },
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([scope.current, "[data-reveal-item]"], {
          clearProps: "all",
          opacity: 1,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={cn(className)}>
      {children}
    </div>
  );
};

export default Reveal;
