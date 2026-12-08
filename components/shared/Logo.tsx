import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  dark?: boolean;
  className?: string;
}

/** Original NRCS wordmark: sun mark + name. No client logo file was supplied. */
const Logo = ({ dark = false, className }: LogoProps) => {
  return (
    <Link
      href="/"
      aria-label="NRCS Solar System — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink shadow-[0_10px_24px_-10px_var(--color-ink)] transition-transform duration-300 group-hover:rotate-6">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 text-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "font-display block text-xl font-extrabold tracking-tight",
            dark ? "text-white" : "text-foreground",
          )}
        >
          NRCS
        </span>
        <span className="mt-1 block text-[0.6rem] font-bold tracking-[0.28em] text-primary uppercase">
          Solar System
        </span>
      </span>
    </Link>
  );
};

export default Logo;
