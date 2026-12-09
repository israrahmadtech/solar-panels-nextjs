"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { GalleryImage } from "@/types/site";
import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

gsap.registerPlugin(useGSAP);

interface GalleryProps {
  images: GalleryImage[];
}

/** Varied masonry aspect ratios, cycled by index. */
const aspects = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[16/10]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/2]",
];

const Gallery = ({ images }: GalleryProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    // Return focus to the photo that opened the viewer.
    lastTriggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + images.length) % images.length;
      });
    },
    [images.length],
  );

  const open = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, step]);

  // Lightbox entrance (motion-safe).
  useGSAP(
    () => {
      if (activeIndex === null) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-lightbox-figure]",
          { opacity: 0, scale: 0.96, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out" },
        );
      });
      return () => mm.revert();
    },
    { scope: lightboxRef, dependencies: [activeIndex] },
  );

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section className="bg-sand">
      <div className="container-x py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="From Our Work"
            title={
              <>
                Panels, inverters &amp; installations{" "}
                <span className="text-gradient-solar">up close</span>
              </>
            }
            description="Photos shared by our team from real products and installation work. Tap any photo to view it larger."
          />
        </Reveal>

        <Reveal stagger className="mt-8 lg:-mt-12 2xl:mt-14">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4 scale-100 lg:scale-90 2xl:scale-100">
            {images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                data-reveal-item
                onClick={(event) => open(index, event.currentTarget)}
                aria-label={`View photo: ${image.caption}`}
                className={cn(
                  "group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl shadow-[0_18px_45px_-30px_rgb(0_51_122/0.5)] transition-shadow duration-300 hover:shadow-[0_26px_55px_-28px_rgb(0_96_192/0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  aspects[index % aspects.length],
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
                <span className="absolute bottom-3 left-3 max-w-[75%] rounded-full bg-ink/55 px-3 py-1.5 text-left text-xs font-bold text-white backdrop-blur-sm">
                  {image.caption}
                </span>
                <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-deep opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {active && activeIndex !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
          onClick={close}
        >
          <figure
            data-lightbox-figure
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-deep sm:aspect-[16/10]">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-contain"
                loading="eager"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-white/80">
              <span>{active.caption}</span>
              <span className="shrink-0 font-semibold text-white/50">
                {activeIndex + 1} / {images.length}
              </span>
            </figcaption>
          </figure>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-solar hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:left-6"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
