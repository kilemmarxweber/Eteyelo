import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  // Style coccinelle : champ compact, ombre xs, anneau de focus doux.
  "flex w-full min-w-0 rounded-md border bg-card px-3 py-1 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30",
  {
    variants: {
      variant: {
        default: "border-input",
        filled:
          "border-transparent bg-muted shadow-none focus-visible:bg-card focus-visible:border-ring",
        flushed:
          "rounded-none border-0 border-b border-input bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:border-ring",
        success:
          "border-success hover:border-success/80 focus-visible:border-success focus-visible:ring-success/20",
        warning:
          "border-warning hover:border-warning/80 focus-visible:border-warning focus-visible:ring-warning/20",
        destructive:
          "border-destructive hover:border-destructive/80 focus-visible:border-destructive focus-visible:ring-destructive/20",
      },
      inputSize: {
        // 16 px sur mobile : en dessous, Safari iOS zoome la page au focus.
        sm: "h-8 px-2.5 text-base md:text-xs",
        default: "h-9",
        lg: "h-11 px-4 text-base md:text-base",
        xl: "h-12 px-5 text-lg md:text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  error?: boolean;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      variant,
      inputSize,
      startIcon,
      endIcon,
      error,
      helperText,
      ...props
    },
    ref
  ) => {
    // Si error est true, on utilise la variante destructive
    const finalVariant = error ? "destructive" : variant;

    return (
      <div className="relative w-full">
        {startIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {startIcon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            inputVariants({ variant: finalVariant, inputSize }),
            startIcon && "pl-10",
            endIcon && "pr-10",
            className
          )}
          ref={ref}
          {...props}
        />
        {endIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {endIcon}
          </div>
        )}
        {helperText && (
          <p
            className={cn(
              "mt-1.5 text-xs",
              error ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };
