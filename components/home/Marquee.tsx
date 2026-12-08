import { Sun } from "lucide-react";

import { marqueeItems } from "@/lib/constants";

const Marquee = () => {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Our services"
      className="overflow-hidden border-y border-border bg-sand py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= marqueeItems.length}
            className="inline-flex items-center gap-8 text-sm font-bold tracking-wide whitespace-nowrap text-ink/80 uppercase"
          >
            {item}
            <Sun className="size-4 text-primary" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
