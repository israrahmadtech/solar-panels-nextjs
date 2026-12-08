import Image from "next/image";
import { Check } from "lucide-react";

import { products, segments } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const SegmentsAndProducts = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Who We Power"
              title={
                <>
                  Systems for every kind of{" "}
                  <span className="text-gradient-solar">roof and load</span>
                </>
              }
              description="Homes, shops, offices and industry — each gets a system designed for its own load pattern and roof."
            />
          </Reveal>

          <Reveal stagger className="mt-14">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {segments.map((segment) => (
                <article
                  key={segment.id}
                  data-reveal-item
                  className="group overflow-hidden rounded-3xl border border-white/12 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={segment.image}
                      alt={segment.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-white">
                      {segment.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {segment.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {segment.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-medium text-white/80"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Core Components"
              title={
                <>
                  Panels, inverters &amp; batteries —{" "}
                  <span className="text-gradient-solar">matched as one system</span>
                </>
              }
              description="A system is only as good as its weakest part. We match every component to your load so nothing is oversized, undersized or wasted."
            />
          </Reveal>

          <Reveal stagger className="mt-14">
            <div className="grid gap-6 md:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  data-reveal-item
                  className="group overflow-hidden rounded-3xl border border-border bg-card shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {product.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default SegmentsAndProducts;
