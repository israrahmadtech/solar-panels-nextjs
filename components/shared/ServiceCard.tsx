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
      className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-card-hover"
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
          className="absolute inset-0 bg-gradient-to-t from-ink/65 via-deep/20 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#F59E0B_0%,#F97316_100%)] text-solar-foreground shadow-[0_12px_24px_-10px_rgb(245_158_11/0.7)] transition-transform duration-300 group-hover:-translate-y-0.5">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      </div>

      <div className="p-6 lg:p-7">
        <h3 className="font-display text-xl font-bold text-foreground 2xl:text-2xl">
          {service.title}
        </h3>
        <p className="mt-2 text-xs 2xl:text-sm leading-relaxed text-muted-foreground">
          {service.summary}
        </p>
        <ul className="mt-2 2xl:mt-4 space-y-2">
          {service.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs 2xl:text-sm text-foreground/85"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-2 2xl:mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-deep transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Learn more
          <span className="grid size-6 place-items-center rounded-full bg-solar/15 text-solar transition-all duration-300 group-hover:bg-solar group-hover:text-solar-foreground">
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;
