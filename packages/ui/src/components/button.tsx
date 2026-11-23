import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "../lib/cn";

export const buttonVariants = tv({
  base: [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full uppercase tracking-[0.08em]",
    "text-xs font-semibold transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  variants: {
    variant: {
      primary:
        "bg-brand-primary text-brand-secondary hover:bg-brand-accent active:bg-brand-primary/90",
      secondary:
        "border border-[#6B1E2E] bg-transparent text-[#6B1E2E] hover:bg-[#6B1E2E] hover:text-white",
      light: "border border-white bg-transparent text-white hover:bg-white hover:text-[#4A1420]",
      outline:
        "border border-[#6B1E2E] bg-transparent text-[#6B1E2E] hover:bg-[#6B1E2E] hover:text-white",
      ghost: "bg-transparent text-text hover:bg-surface",
      danger: "bg-danger text-bg hover:bg-danger/90",
      link: "bg-transparent text-gold underline-offset-4 hover:underline",
    },
    size: {
      sm: "h-9 px-4 text-xs",
      md: "h-11 px-6 py-2",
      lg: "h-12 px-8 text-sm",
      icon: "h-11 w-11",
    },
    fullWidth: {
      true: "w-full",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, fullWidth, asChild = false, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    />
  );
});
