import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  // Style coccinelle : pastille arrondie, texte xs, couleurs d’état en
  // teinte douce (fond 10–15 %, texte de la couleur) plutôt qu’en aplat.
  "inline-flex w-fit items-center gap-1 border border-transparent leading-tight font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive:
          "bg-destructive/10 text-destructive dark:bg-destructive/20",
        success: "bg-success/12 text-success dark:bg-success/20",
        warning:
          "bg-warning/18 text-[color-mix(in_oklch,var(--warning)_55%,var(--foreground))] dark:bg-warning/20 dark:text-warning",
        info: "bg-info/12 text-info dark:bg-info/20",
        outline: "border-border text-foreground",
        "outline-primary": "border-primary/40 text-primary",
        "outline-destructive": "border-destructive/40 text-destructive",
        "outline-success": "border-success/40 text-success",
        ghost: "text-foreground hover:bg-muted",
        dot: "bg-muted text-muted-foreground",
        gradient:
          "bg-linear-to-r from-primary to-primary/75 text-primary-foreground",
      },
      size: {
        xs: "px-1.5 py-px text-[10px] rounded-full",
        sm: "px-2 py-0.5 text-xs rounded-full",
        default: "px-2.5 py-0.5 text-xs rounded-full",
        lg: "px-3 py-1 text-sm rounded-full",
        xl: "px-3.5 py-1.5 text-sm rounded-full",
      },
      shape: {
        default: "",
        pill: "rounded-full",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
  icon?: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, shape, dot, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, size, shape }), className)}
        {...props}
      >
        {dot && (
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" />
        )}
        {icon && <span className="flex items-center [&>svg]:size-3">{icon}</span>}
        {children}
      </div>
    );
  }
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
