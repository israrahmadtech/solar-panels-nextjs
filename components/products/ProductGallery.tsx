"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { ProductImage } from "@/lib/products";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

// Generated shots are transparent PNGs served by the product-images
// route; they must be shown whole (object-contain) on a light panel
// instead of cropped like the client photos.
const isGeneratedImage = (src: string) =>
  src.startsWith("/api/product-images/");

const generatedPanelClass =
  "bg-gradient-to-br from-white via-sand to-accent/15";

const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mainButtonRef = useRef<HTMLButtonElement>(null);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex(
        (current) => (current + direction + images.length) % images.length,
      );
    },
    [images.length],
  );

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    mainButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, closeLightbox, step]);

  const active = images[activeIndex];
  const activeIsGenerated = isGeneratedImage(active.src);

  return (
    <div>
      <button
        ref={mainButtonRef}
        type="button"
        onClick={() => setLightboxOpen(true)}
        className={cn(
          "group relative block aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-[0_28px_60px_-35px_rgb(0_51_122/0.6)] focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none",
          activeIsGenerated && generatedPanelClass,
        )}
        aria-label={`Open larger view of ${productName} photos`}
      >
        {activeIsGenerated ? (
          <>
            <div
              className="bg-panel-grid-light absolute inset-0 opacity-70"
              aria-hidden="true"
            />
            <div className="absolute inset-0 p-6 sm:p-10">
              <div className="relative h-full w-full">
                <Image
                  key={active.src}
                  src={active.src}
                  alt={active.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-contain drop-shadow-[0_22px_28px_rgb(0_51_122/0.2)] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <Image
              key={active.src}
              src={active.src}
              alt={active.alt}
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
              aria-hidden="true"
            />
          </>
        )}
        <span className="absolute right-4 bottom-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-sm font-bold text-white backdrop-blur">
          <Expand className="size-4" aria-hidden="true" />
          View photos
        </span>
        <span className="absolute bottom-4 left-4 z-10 rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-deep backdrop-blur">
          {activeIndex + 1} / {images.length}
        </span>
      </button>

      <div
        className="mt-4 flex max-w-full gap-3 overflow-x-auto pb-1"
        role="group"
        aria-label={`${productName} photos`}
      >
        {images.map((image, index) => {
          const thumbIsGenerated = isGeneratedImage(image.src);
          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
              aria-label={`Show photo ${index + 1}: ${image.alt}`}
              className={cn(
                "relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-2xl transition-all focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none sm:w-28",
                thumbIsGenerated && generatedPanelClass,
                index === activeIndex
                  ? "ring-2 ring-solar ring-offset-2 ring-offset-background"
                  : "opacity-70 hover:opacity-100",
              )}
            >
              {thumbIsGenerated ? (
                <div className="absolute inset-0 p-2">
                  <div className="relative h-full w-full">
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-contain drop-shadow-[0_8px_10px_rgb(0_51_122/0.18)]"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{active.alt}.</p>

      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
          aria-modal="true"
          aria-label={`${productName} photo viewer`}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none sm:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <figure
            className="relative max-h-full w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className={cn(
                "relative aspect-[4/3] max-h-[78vh] w-full overflow-hidden rounded-3xl",
                activeIsGenerated && generatedPanelClass,
              )}
            >
              {activeIsGenerated ? (
                <>
                  <div
                    className="bg-panel-grid-light absolute inset-0 opacity-70"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 p-6 sm:p-10">
                    <div className="relative h-full w-full">
                      <Image
                        key={active.src}
                        src={active.src}
                        alt={active.alt}
                        fill
                        sizes="100vw"
                        className="object-contain drop-shadow-[0_24px_30px_rgb(0_51_122/0.22)]"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <Image
                  key={active.src}
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            </div>
            <figcaption className="mt-4 text-center text-sm font-semibold text-white/80">
              {active.alt} — {activeIndex + 1} of {images.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none sm:right-6"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default ProductGallery;
