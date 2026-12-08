import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { faqs } from "@/lib/constants";
import { whatsappLink } from "@/lib/config";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import FaqAccordion from "@/components/faq/FaqAccordion";

const FaqPreview = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Questions"
            title={
              <>
                Answers before{" "}
                <span className="text-gradient-solar">you even call</span>
              </>
            }
            description="The questions customers ask us most — system types, quotations, service areas and repairs. Anything else, just ask on WhatsApp."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg">
              <a
                href={whatsappLink("Assalam-o-Alaikum, I have a question about solar systems.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Ask a Question
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/faq">
                All FAQs
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <FaqAccordion items={faqs.slice(0, 5)} />
        </Reveal>
      </div>
    </section>
  );
};

export default FaqPreview;
