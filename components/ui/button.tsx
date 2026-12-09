import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-6 items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs 2xl:text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[linear-gradient(135deg,#F59E0B_0%,#F97316_100%)] text-solar-foreground shadow-[0_12px_30px_-10px_rgb(245_158_11/0.65)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_18px_36px_-12px_rgb(245_158_11/0.7)] active:translate-y-0",
        secondary:
          "bg-[linear-gradient(135deg,#00337A_0%,#0060C0_100%)] text-white shadow-[0_12px_30px_-12px_rgb(0_51_122/0.6)] hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0",
        dark: "bg-deep text-white shadow-[0_10px_30px_-12px_var(--color-deep)] hover:-translate-y-0.5 hover:bg-ink-soft active:translate-y-0",
        outline:
          "border border-deep/25 bg-white/60 text-deep backdrop-blur hover:border-primary hover:bg-sand hover:text-primary",
        ghost: "text-deep hover:bg-muted hover:text-primary",
        link: "text-primary underline-offset-4 hover:text-deep hover:underline",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-10 2xl:h-11 px-3 text-xs 2xl:text-sm",
        lg: "h-11 2xl:h-12 px-6 2xl:px-8 text-sm 2xl:text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
