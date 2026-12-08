import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Check,
  Cpu,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";

import type { ServiceItem } from "@/types/site";

const iconById: Record<string, typeof Sun> = {
  solar: Sun,
  electrical: Zap,
  electronics: Cpu,
  installation: Wrench,
  products: BatteryCharging,
  commercial: Building2,
};

interface ServiceCardProps {
  service: ServiceItem;
  href?: string;
}

const ServiceCard = ({ service, href = "/services" }: ServiceCardProps) => {
  const Icon = iconById[service.id] ?? Sun;

  return (
    <article
      data-reveal-item
      className="group overflow-hidden rounded-3xl border border-border bg-card shadow-[0_18px_45px_-30px_rgb(10_30_46/0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-28px_rgb(10_30_46/0.5)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-foreground">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {service.summary}
        </p>
        <ul className="mt-4 space-y-2">
          {service.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-sm text-foreground/85"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-ink"
        >
          Learn more
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;
