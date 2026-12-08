import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** True when the logo sits on a dark surface (footer): wraps it in a light chip. */
  dark?: boolean;
  /** Explicit placement variant; defaults to the `dark` prop's behaviour. */
  variant?: "header" | "footer";
  className?: string;
}

/**
 * Client NRCS logo (public/logo.png, 2172×724, transparent).
 * The artwork already carries the NRCS wordmark, so the header adds only a
 * small "SOLAR SYSTEM" caption beside it instead of a duplicate wordmark.
 * On dark surfaces the logo sits on a white chip so its rough edges stay clean.
 */
const Logo = ({ dark = false, variant, className }: LogoProps) => {
  const onDark = variant ? variant === "footer" : dark;

  return (
    <Link
      href="/"
      aria-label="NRCS Solar System — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {onDark ? (
        <span className="inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)] transition-transform duration-300 group-hover:-translate-y-0.5">
          <Image
            src="/logo.png"
            alt="NRCS Solar System"
            width={2172}
            height={724}
            className="h-9 w-auto object-contain sm:h-10"
          />
        </span>
      ) : (
        <>
          <Image
            src="/logo.png"
            alt="NRCS Solar System"
            width={2172}
            height={724}
            preload
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11 lg:h-12"
          />
          <span
            className="hidden border-l border-border pl-3 text-[0.6rem] leading-relaxed font-bold tracking-[0.3em] text-deep uppercase md:block"
            aria-hidden="true"
          >
            Solar
            <br />
            System
          </span>
        </>
      )}
    </Link>
  );
};

export default Logo;
