import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg text-base font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        default: "bg-white text-gray-900 shadow-lg hover:shadow-xl hover:shadow-gold-light/20 hover:bg-white/95",
        primary: "bg-gradient-to-r from-gold-light to-gold-dark text-white shadow-lg hover:shadow-xl hover:shadow-gold-light/30 hover:brightness-110",
        outline: "border-2 border-white/30 text-white hover:border-gold-light hover:bg-gold-light/5 hover:text-gold-light",
        subtle: "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:backdrop-blur-md",
        gold: "bg-gradient-to-br from-gold-light via-gold to-gold-dark text-white shadow-lg hover:shadow-2xl hover:shadow-gold-light/40 hover:brightness-105",
      },
      size: {
        sm: "h-9 px-4 py-2 text-sm rounded-md",
        default: "h-12 px-6 py-3",
        lg: "h-14 px-8 py-4 text-lg",
        xl: "h-16 px-10 py-5 text-xl",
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