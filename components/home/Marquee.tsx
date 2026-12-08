import { Sun } from "lucide-react";

import { marqueeItems } from "@/lib/constants";

const Marquee = () => {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Our services"
      className="group relative overflow-hidden border-y border-white/10 bg-deep py-5"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-deep to-transparent sm:w-24"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-deep to-transparent sm:w-24"
        aria-hidden="true"
      />
      <div className="flex w-max animate-marquee items-center gap-8 pr-8 group-hover:[animation-play-state:paused]">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= marqueeItems.length}
            className="inline-flex items-center gap-8 text-sm font-bold tracking-wide whitespace-nowrap text-white/85 uppercase"
          >
            {item}
            <Sun className="size-4 shrink-0 text-solar" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
