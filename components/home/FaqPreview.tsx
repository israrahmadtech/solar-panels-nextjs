import Link from "next/link";
import { ArrowRight, Phone, Send } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { faqs } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import FaqAccordion from "@/components/faq/FaqAccordion";

const FaqPreview = () => {
  return (
    <section className="bg-background">
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-28 2xl:py-32">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Questions"
            title={
              <>
                Answers before{" "}
                <span className="text-gradient-solar">you even call</span>
              </>
            }
            description="The questions customers ask us most — system types, quotations, service areas and repairs. Anything else, just send us a message."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">
                <Send aria-hidden="true" />
                Ask a Question
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/faq">
                All FAQs
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-sand p-6">
            <p className="font-display text-lg font-bold text-foreground">
              Prefer to talk it through?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Call us with your location and a recent electricity bill, and we
              will talk through your load and options.
            </p>
            <a
              href={siteConfig.phones[0].href}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-deep"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {siteConfig.phones[0].label}
            </a>
          </div>
        </Reveal>

        <Reveal>
          <FaqAccordion items={faqs.slice(0, 5)} />
          <p className="mt-6 text-sm text-muted-foreground">
            Looking for more detail?{" "}
            <Link
              href="/faq"
              className="font-bold text-primary underline-offset-4 hover:underline"
            >
              Read all frequently asked questions
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default FaqPreview;
