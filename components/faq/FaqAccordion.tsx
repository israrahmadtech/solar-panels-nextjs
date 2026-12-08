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
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_30px_-24px_rgb(10_30_46/0.4)]"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5">
              <span className="font-display text-base font-bold text-foreground sm:text-lg">
                {item.question}
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-primary transition-all duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-base">
              {item.answer}
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};

export default FaqAccordion;
