import * as React from "react"

import { cn } from "@/lib/utils"

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  // overscroll-x-contain : le glissement horizontal du tableau ne déclenche pas
  // le « retour arrière » par balayage de Safari iOS / Chrome Android.
  <div className="relative w-full overflow-auto overscroll-x-contain">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("bg-muted/50 [&_tr]:border-b [&_tr]:hover:bg-transparent", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-3 text-left align-middle font-medium text-foreground [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("px-3 py-2.5 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

/**
 * Style de tableau partagé (modèle coccinelle) : carte blanche à bord fin,
 * en-tête grisé, lignes aérées. À réutiliser pour les <table> écrits à la
 * main dans les pages, afin que tous les menus aient le même rendu.
 */
const tableStyles = {
  /** Conteneur : carte arrondie qui porte le tableau. */
  shell: "overflow-hidden rounded-xl border border-border bg-card shadow-card",
  /** Défilement horizontal à l’intérieur du conteneur. */
  scroll: "relative w-full overflow-x-auto overscroll-x-contain",
  table: "w-full caption-bottom text-sm",
  thead: "bg-muted/50",
  headRow: "border-b border-border",
  th: "h-10 px-3 text-left align-middle font-medium whitespace-nowrap text-foreground",
  row: "border-b border-border transition-colors last:border-0 hover:bg-muted/40 data-[state=selected]:bg-muted",
  td: "px-3 py-2.5 align-middle",
  tfoot: "border-t border-border bg-muted/50 font-medium",
  /** Ligne « aucune donnée ». */
  empty: "h-24 text-center text-muted-foreground",
} as const;

/** Conteneur standard d’un tableau (carte + défilement horizontal). */
function TableShell({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="table-shell" className={cn(tableStyles.shell, className)} {...props}>
      {children}
    </div>
  );
}

export {
  tableStyles,
  TableShell,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
