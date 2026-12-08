import Image from "next/image";
import { ArrowUpRight, Facebook, MapPin } from "lucide-react";

import { siteConfig } from "@/lib/config";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

export interface ShowcaseItem {
  title: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
}

interface ShowcaseProps {
  items: ShowcaseItem[];
}

const Showcase = ({ items }: ShowcaseProps) => {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Recent Work"
            title={
              <>
                Real installations,{" "}
                <span className="text-gradient-solar">real local work</span>
              </>
            }
            description="A look at the kind of projects NRCS Solar System delivers — from rooftop structures in Bara Bazar to solar water pumping for farms."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <div className="grid gap-6 md:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.title}
                data-reveal-item
                className="group relative overflow-hidden rounded-3xl shadow-[0_22px_50px_-30px_rgb(10_30_46/0.55)]"
              >
                <div className="relative aspect-[4/5] sm:aspect-[3/4]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 bottom-0 left-0 p-6">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-primary uppercase">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {item.location}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-border bg-sand px-6 py-6 text-center sm:flex-row sm:text-left">
            <p className="max-w-xl text-sm leading-relaxed text-foreground/80">
              See more installation videos and updates on our Facebook page,
              and find us on Google for directions and customer feedback.
            </p>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-ink-soft"
              >
                <Facebook className="size-4" aria-hidden="true" />
                Facebook
              </a>
              <a
                href={siteConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Find us on Google
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Showcase;
