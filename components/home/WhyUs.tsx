import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, MapPinned, Ruler, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";

const reasons = [
  {
    icon: Ruler,
    title: "Sized to your real load",
    summary:
      "We size systems from your bill and appliances, not from guesswork — so you pay for the power you actually need.",
  },
  {
    icon: MapPinned,
    title: "Local team, nationwide service",
    summary:
      "Based in Bara Bazar, Khyber Pakhtunkhwa, serving customers throughout Pakistan with a local team's accountability.",
  },
  {
    icon: Wrench,
    title: "Support after installation",
    summary:
      "Installation is only the start. We provide maintenance and repair, with electrical and electronics parts under the same roof.",
  },
  {
    icon: Handshake,
    title: "Complete, honest guidance",
    summary:
      "Solar, electrical and electronics in one place — one team to advise, supply, install and support your system.",
  },
];

interface WhyUsProps {
  image: string;
  imageAlt: string;
}

const WhyUs = ({ image, imageAlt }: WhyUsProps) => {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-35px_rgb(10_30_46/0.55)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/15 bg-ink/70 p-5 backdrop-blur-xl">
              <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                NRCS Solar System
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                Your trusted partner for solar, electrical &amp; electronics
                solutions — quality products, best services, nationwide
                coverage.
              </p>
            </div>
          </div>
          <div
            className="absolute -top-5 -right-3 hidden rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-[0_20px_40px_-18px_var(--color-primary)] animate-float-slow sm:block"
            aria-hidden="true"
          >
            <p className="font-display text-2xl leading-none font-extrabold">
              Solar
            </p>
            <p className="mt-1 text-xs font-bold tracking-wide uppercase">
              Electrical • Electronics
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Why Choose NRCS
            </p>
            <h2 className="font-display text-3xl leading-tight font-bold text-balance text-foreground sm:text-4xl lg:text-[2.75rem]">
              A local team that treats your system{" "}
              <span className="text-gradient-solar">like our own</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              From the first survey to years of after-support, one accountable
              team handles your panels, inverter, batteries, wiring and parts.
            </p>
          </Reveal>

          <Reveal stagger className="mt-9">
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((reason) => (
                <article
                  key={reason.title}
                  data-reveal-item
                  className="rounded-3xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-muted text-primary">
                    <reason.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 text-base font-bold text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {reason.summary}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <Button asChild size="lg" variant="dark">
              <Link href="/about">
                More About NRCS
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
