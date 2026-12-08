"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import type { FaqItem } from "@/types/site";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

const FaqAccordion = ({ items, className }: FaqAccordionProps) => {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className={cn("space-y-3", className)}
    >
      {items.map((item, index) => (
        <Accordion.Item
          key={item.question}
          value={`faq-${index}`}
          className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_10px_30px_-24px_rgb(0_51_122/0.4)] transition-all duration-300 hover:border-primary/40 data-[state=open]:border-primary/50 data-[state=open]:shadow-[0_20px_40px_-24px_rgb(0_96_192/0.45)]"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset focus-visible:outline-none sm:px-6 sm:py-5">
              <span className="flex items-baseline gap-3">
                <span
                  className="font-display hidden text-sm font-extrabold text-primary/40 tabular-nums sm:inline"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {item.question}
                </span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand text-primary transition-all duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-primary group-data-[state=open]:text-white">
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pl-14 sm:text-base">
              {item.answer}
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};

export default FaqAccordion;
