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
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl leading-tight font-bold text-balance text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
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
              className="border-white/25 bg-white/5 text-white hover:border-primary hover:text-primary"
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
