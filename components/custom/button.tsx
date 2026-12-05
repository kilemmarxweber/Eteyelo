"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { IconLoader2 } from "@tabler/icons-react";

const buttonVariants = cva(
  // Même langage visuel que components/ui/button (style coccinelle) :
  // aplats sans grosses ombres colorées, bordures fines, focus doux.
  "inline-flex items-center justify-center whitespace-nowrap rounded-md border border-transparent bg-clip-padding text-sm font-medium transition-all duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/20",
        success:
          "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/25",
        warning:
          "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/25",
        outline:
          "border-border bg-card text-foreground shadow-xs hover:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/60",
        "outline-destructive":
          "border-destructive/40 bg-card text-destructive shadow-xs hover:bg-destructive/10 dark:bg-input/30",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-muted hover:text-foreground dark:hover:bg-muted/60",
        link: "text-primary underline-offset-4 hover:underline",
        gradient:
          "bg-linear-to-r from-primary to-primary/75 text-primary-foreground hover:brightness-105",
      },
      size: {
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-3 text-xs",
        default: "h-9 gap-1.5 px-3.5",
        lg: "h-10 gap-1.5 px-5",
        xl: "h-11 gap-2 px-6 text-base",
        icon: "size-9",
        "icon-sm": "size-8 rounded-[min(var(--radius-md),10px)]",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftSection?: React.ReactNode;
  rightSection?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      disabled,
      loading = false,
      leftSection,
      rightSection,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    // Quand asChild=true, Radix Slot ne tolère qu'un seul enfant React.
    // leftSection/rightSection/loading n'ont pas de sens sur un élément externe
    // (ex: <Link>), donc on transmet uniquement children au Slot.
    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={loading || disabled}
        ref={ref}
        {...props}
      >
        {((leftSection && loading) ||
          (!leftSection && !rightSection && loading)) && (
          <IconLoader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        {!loading && leftSection && <div className="mr-2">{leftSection}</div>}
        {children}
        {!loading && rightSection && <div className="ml-2">{rightSection}</div>}
        {rightSection && loading && (
          <IconLoader2 className="ml-2 h-4 w-4 animate-spin" />
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
