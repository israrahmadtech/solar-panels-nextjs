import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";

import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images[0];
  // Generated shots are transparent PNGs served by the product-images
  // route; they must be shown whole (object-contain) on a light panel
  // instead of cropped like the client photos.
  const isGenerated = image.src.startsWith("/products/");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_20px_45px_-30px_rgb(0_51_122/0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_30px_60px_-28px_rgb(0_96_192/0.55)]">
      <Link
        href={`/products/${product.slug}`}
        className={
          isGenerated
            ? "relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-white via-sand to-accent/15 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            : "relative block aspect-[4/3] overflow-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        }
        aria-label={`View details for ${product.name}`}
      >
        {isGenerated ? (
          <>
            <div
              className="bg-panel-grid-light absolute inset-0 opacity-70"
              aria-hidden="true"
            />
            <div className="absolute inset-0 p-6 sm:p-8">
              <div className="relative h-full w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain drop-shadow-[0_18px_24px_rgb(0_51_122/0.18)] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              aria-hidden="true"
            />
          </>
        )}
        <span className="absolute top-4 left-4 z-10 rounded-full bg-ink/70 px-3 py-1.5 text-[8px] 2xl:text-[0.65rem] font-bold tracking-[0.16em] text-white uppercase backdrop-blur">
          {product.category}
        </span>
        <span className="absolute right-4 bottom-4 z-10 rounded-full bg-solar px-3 py-1.5 text-[9px] 2xl:text-[0.65rem] font-bold tracking-[0.16em] text-solar-foreground uppercase">
          Quote only
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 2xl:p-6">
        <h3 className="font-display text-lg leading-snug font-bold text-foreground sm:text-lg 2xl:text-xl">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-xs 2xl:text-sm leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>
        <div className="mt-5 flex gap-2">
          <Button asChild size="sm" variant="secondary">
            <Link className="flex gap-1" href={`/products/${product.slug}`}>
              View Details
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link href={`/contact?product=${product.slug}`}>
              <Send aria-hidden="true" />
              Get a Quote
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
