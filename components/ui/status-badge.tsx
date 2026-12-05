"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "completed" | "cancelled" | "error";
  label: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const getVariant = () => {
    switch (status) {
      case "active":
        return "default";
      case "inactive":
        return "secondary";
      case "pending":
        return "outline";
      case "completed":
        return "default";
      case "cancelled":
        return "destructive";
      case "error":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getColor = () => {
    switch (status) {
      // Teintes douces issues des couleurs du thème (clair et sombre).
      case "active":
        return "border-success/25 bg-success/12 text-success";
      case "inactive":
        return "border-border bg-muted text-muted-foreground";
      case "pending":
        return "border-warning/35 bg-warning/15 text-[color-mix(in_oklch,var(--warning)_55%,var(--foreground))] dark:text-warning";
      case "completed":
        return "border-primary/25 bg-primary/10 text-primary";
      case "cancelled":
      case "error":
        return "border-destructive/25 bg-destructive/10 text-destructive";
      default:
        return "border-border bg-muted text-muted-foreground";
    }
  };

  return (
    <Badge 
      variant={getVariant()}
      className={cn(
        "border",
        getColor(),
        className
      )}
    >
      {label}
    </Badge>
  );
} 