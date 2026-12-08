import Image from "next/image";
import { Check } from "lucide-react";

import { services } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/config";
import Reveal from "@/components/shared/Reveal";

const ServiceRows = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:space-y-24 lg:px-8 lg:py-28">
        {services.map((service, index) => {
          const reversed = index % 2 === 1;

          return (
            <Reveal key={service.id}>
              <article
                className={cn(
                  "grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                )}
              >
                <div
                  className={cn(
                    "relative aspect-[16/11] overflow-hidden rounded-[2rem] shadow-[0_28px_60px_-35px_rgb(10_30_46/0.55)]",
                    reversed && "lg:order-2",
                  )}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="font-display absolute top-5 left-5 rounded-full bg-ink/85 px-4 py-2 text-xs font-bold tracking-[0.18em] text-primary uppercase backdrop-blur">
                    {String(index + 1).padStart(2, "0")} — Service
                  </span>
                </div>

                <div className={cn(reversed && "lg:order-1")}>
                  <h2 className="font-display text-3xl font-bold text-balance text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base text-foreground/85"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(
                      `Assalam-o-Alaikum, I want a quotation for: ${service.title}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Ask for a Quote
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceRows;
