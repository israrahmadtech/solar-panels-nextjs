import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import Reveal from "@/components/shared/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumb: string;
}

const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumb,
}: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-ink">
      {image && (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-35"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40"
        aria-hidden="true"
      />
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-16 sm:px-6 lg:px-8 lg:pt-48 lg:pb-24">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-white/60"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span className="text-primary">{breadcrumb}</span>
          </nav>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
            <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="font-display max-w-3xl text-4xl leading-tight font-extrabold text-balance text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default PageHero;
