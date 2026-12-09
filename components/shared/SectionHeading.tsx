import { Sun } from "lucide-react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        "max-w-3xl scale-100 lg:scale-85 2xl:scale-100",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p
        className={cn(
          "mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.22em] uppercase ring-1",
          dark
            ? "bg-white/10 text-accent ring-white/15"
            : "bg-sand text-deep ring-accent/25",
        )}
      >
        <Sun className="size-3.5 shrink-0 text-solar" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-3xl leading-[1.12] font-bold text-balance sm:text-4xl lg:text-5xl xl:text-[3.25rem] 2xl:text-6xl",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg lg:text-xl",
            dark ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
