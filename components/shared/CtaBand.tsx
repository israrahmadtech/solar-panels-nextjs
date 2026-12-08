import Link from "next/link";
import { Phone, Send } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";

interface CtaBandProps {
  title?: string;
  description?: string;
}

const CtaBand = ({
  title = "Ready to power your home or business with solar?",
  description = "Share your recent electricity bill and load through our contact form and get honest guidance on the right system size, type and quotation — no obligation.",
}: CtaBandProps) => {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,var(--color-ink)_0%,var(--color-deep)_55%,var(--color-primary)_130%)]">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-solar/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-16 lg:py-20 2xl:py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.22em] text-accent uppercase ring-1 ring-white/15">
            <span
              className="inline-block size-1.5 rounded-full bg-solar"
              aria-hidden="true"
            />
            Free consultation
          </p>
          <h2 className="font-display text-3xl leading-tight font-bold text-balance text-white sm:text-4xl lg:text-5xl 2xl:text-6xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">
                <Send aria-hidden="true" />
                Get a Free Quote
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:border-solar hover:bg-white/10 hover:text-solar"
            >
              <a href={siteConfig.phones[0].href}>
                <Phone aria-hidden="true" />
                Call {siteConfig.phones[0].label}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CtaBand;
