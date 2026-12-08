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
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase",
          dark ? "text-primary" : "text-primary",
        )}
      >
        <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
        {eyebrow}
        {align === "center" && (
          <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
        )}
      </p>
      <h2
        className={cn(
          "font-display text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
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
