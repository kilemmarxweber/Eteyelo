"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  ChevronLeft,
  ChevronRight,
  MoreHorizontal, 
} from "lucide-react";
import { TableSkeleton } from "./table-skeleton";
import { EmptyTableState } from "./empty-table-state";
import { tableStyles } from "./table";
import { cn } from "@/lib/utils";
import { useIsMobileLayout } from "@/hooks/use-is-mobile-layout";

interface ResponsiveDataTableFooterCell {
  content?: React.ReactNode;
  colSpan?: number;
  className?: string;
}

interface ResponsiveDataTableProps<TData> {
  data: TData[];
  columns: {
    key: string;
    header: React.ReactNode;
    cell: (item: TData) => React.ReactNode;
  }[];
  cardConfig: {
    title: (item: TData) => string;
    subtitle: (item: TData) => string;
    details: (item: TData) => Array<{
      label: string;
      value: React.ReactNode;
    }>;
    actions: (item: TData) => Array<{
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      onClick: () => void;
      variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    }>;
  };
  footer?: {
    cells: ResponsiveDataTableFooterCell[];
    summary?: React.ReactNode;
  };
  loading?: boolean;
  emptyMessage?: string;
  searchTerm?: string;
  getRowId?: (item: TData) => string;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /**
   * Lignes rendues par page (défaut 25). `0` = tout afficher.
   * Seule la page courante est montée dans le DOM : une liste de milliers
   * de paiements ne bloque plus le navigateur.
   */
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 25;

function TableFooterRow({
  cells,
}: {
  cells: ResponsiveDataTableFooterCell[];
}) {
  return (
    <tfoot className="sticky bottom-0 bg-muted/90 text-sm backdrop-blur-sm">
      <tr className="border-t border-border">
        {cells.map((cell, index) => (
          <td
            key={index}
            colSpan={cell.colSpan}
            className={cn(tableStyles.td, "font-medium", cell.className)}
          >
            {cell.content}
          </td>
        ))}
      </tr>
    </tfoot>
  );
}

export function ResponsiveDataTable<TData>({
  data,
  columns,
  cardConfig,
  footer,
  loading = false,
  emptyMessage = "Aucune donnée trouvée",
  searchTerm = "",
  getRowId,
  selectedIds,
  onSelectionChange,
  pageSize = DEFAULT_PAGE_SIZE,
}: ResponsiveDataTableProps<TData>) {
  const isMobile = useIsMobileLayout();
  const [pageIndex, setPageIndex] = React.useState(0);
  const selectable = Boolean(onSelectionChange);

  const paginated = pageSize > 0 && data.length > pageSize;
  const pageCount = paginated ? Math.ceil(data.length / pageSize) : 1;
  const currentPage = Math.min(pageIndex, pageCount - 1);
  const pageStart = paginated ? currentPage * pageSize : 0;

  // Nouveau filtre / recherche (nombre de lignes modifié) : retour page 1.
  React.useEffect(() => {
    setPageIndex(0);
  }, [data.length]);

  const pageData = React.useMemo(
    () => (paginated ? data.slice(pageStart, pageStart + pageSize) : data),
    [data, paginated, pageStart, pageSize],
  );

  // Index absolu (pas relatif à la page) : ids stables d'une page à l'autre.
  const resolveId = React.useCallback(
    (item: TData, index: number) =>
      getRowId?.(item) ?? String(pageStart + index),
    [getRowId, pageStart],
  );

  const pageIds = React.useMemo(
    () => pageData.map((item, index) => resolveId(item, index)),
    [pageData, resolveId],
  );
  const selectedSet = React.useMemo(
    () => new Set(selectedIds ?? []),
    [selectedIds],
  );
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedSet.has(id));
  const somePageSelected = pageIds.some((id) => selectedSet.has(id));

  const toggleAllPage = (checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      onSelectionChange(Array.from(new Set([...(selectedIds ?? []), ...pageIds])));
      return;
    }
    const remove = new Set(pageIds);
    onSelectionChange((selectedIds ?? []).filter((id) => !remove.has(id)));
  };

  const toggleOne = (id: string, checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      onSelectionChange(Array.from(new Set([...(selectedIds ?? []), id])));
      return;
    }
    onSelectionChange((selectedIds ?? []).filter((current) => current !== id));
  };

  const paginationBar = paginated ? (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3 max-md:flex-col-reverse max-md:items-stretch">
      <div className="text-sm text-muted-foreground tabular-nums max-md:text-center max-md:text-xs">
        {pageStart + 1}–{Math.min(pageStart + pageSize, data.length)} sur{" "}
        {data.length}
      </div>
      <div className="flex items-center gap-2 max-md:justify-between">
        <Button
          variant="outline"
          size="sm"
          className="max-md:h-10 max-md:min-w-10"
          onClick={() => setPageIndex(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          aria-label="Page précédente"
        >
          <ChevronLeft />
          <span className="max-sm:sr-only">Précédent</span>
        </Button>
        <span className="px-1 text-sm text-muted-foreground tabular-nums">
          Page{" "}
          <span className="font-medium text-foreground">{currentPage + 1}</span>{" "}
          sur {pageCount}
        </span>
        <Button
          variant="outline"
          size="sm"
          className="max-md:h-10 max-md:min-w-10"
          onClick={() => setPageIndex(Math.min(pageCount - 1, currentPage + 1))}
          disabled={currentPage >= pageCount - 1}
          aria-label="Page suivante"
        >
          <span className="max-sm:sr-only">Suivant</span>
          <ChevronRight />
        </Button>
      </div>
    </div>
  ) : null;

  const footerCells =
    selectable && footer?.cells.length
      ? [{ content: null as React.ReactNode }, ...footer.cells]
      : footer?.cells;


  if (loading) {
    return <TableSkeleton />;
  }

  if (data.length === 0) {
    return <EmptyTableState message={emptyMessage} searchTerm={searchTerm} />;
  }

  const selectHeader = (
    <Checkbox
      checked={allPageSelected ? true : somePageSelected ? "indeterminate" : false}
      onCheckedChange={(value) => toggleAllPage(value === true)}
      aria-label="Tout sélectionner"
    />
  );

  // Vue mobile - Cards
  if (isMobile) {
    return (
      <div className="space-y-3">
        {pageData.map((item, index) => {
          const rowId = resolveId(item, index);
          const checked = selectedSet.has(rowId);
          const actions = cardConfig.actions(item);
          // ≤ 2 actions : boutons pleine largeur en bas (pouce) ; sinon un seul menu « ⋯ ».
          const inlineActions = actions.length > 0 && actions.length <= 2;
          return (
          <Card
            key={rowId}
            className={cn(
              "touch-manipulation gap-0 overflow-hidden py-0 transition-[box-shadow,border-color]",
              "[@media(hover:hover)]:hover:shadow-card-hover",
              checked && "border-primary/40 ring-1 ring-primary/30",
            )}
          >
            <CardHeader className="gap-0 border-b px-4 py-3">
              <div className="flex items-start justify-between gap-2">
                {selectable ? (
                  <label className="-my-2 -ml-2 flex shrink-0 cursor-pointer items-center justify-center p-2.5">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(value) => toggleOne(rowId, value === true)}
                      aria-label="Sélectionner"
                    />
                  </label>
                ) : null}
                <div className="min-w-0 flex-1">
                  <CardTitle className="line-clamp-2 text-[15px] leading-snug font-semibold break-words">
                    {cardConfig.title(item)}
                  </CardTitle>
                  <p className="mt-0.5 text-[13px] leading-snug break-words text-muted-foreground">
                    {cardConfig.subtitle(item)}
                  </p>
                </div>
                {actions.length > 2 ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="-mr-1.5 -mt-1 size-9 shrink-0"
                        aria-label="Actions"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {actions.map((action, actionIndex) => (
                        <DropdownMenuItem
                          key={actionIndex}
                          onClick={action.onClick}
                          className={cn(
                            "min-h-10",
                            action.variant === "destructive" && "text-destructive",
                          )}
                        >
                          <action.icon className="mr-2 h-4 w-4" />
                          {action.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : null}
              </div>
            </CardHeader>

            <CardContent className="px-4 py-2">
              <div className="divide-y divide-border/60">
                {cardConfig.details(item).map((detail, detailIndex) => (
                  <div key={detailIndex} className="flex items-start justify-between gap-3 py-1.5">
                    <span className="max-w-[45%] shrink-0 pt-0.5 text-[11px] leading-tight font-medium tracking-wide break-words text-muted-foreground uppercase">
                      {detail.label}
                    </span>
                    <span className="min-w-0 flex-1 text-right text-sm break-words">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              {inlineActions ? (
                <div className="mt-2 mb-1 flex gap-2 border-t pt-3">
                  {actions.map((action, actionIndex) => (
                    <Button
                      key={actionIndex}
                      variant={action.variant || "outline"}
                      size="sm"
                      onClick={action.onClick}
                      className="h-10 flex-1"
                    >
                      <action.icon className="mr-2 h-4 w-4" />
                      {action.label}
                    </Button>
                  ))}
                </div>
              ) : null}
            </CardContent>
          </Card>
          );
        })}
        {footer?.summary ??
          (footer?.cells.length ? (
            <div className="flex items-center justify-between rounded-xl border bg-muted/50 px-4 py-3 text-sm font-medium">
              {footer.cells.map((cell, index) =>
                cell.content ? (
                  <span key={index} className={cell.className}>
                    {cell.content}
                  </span>
                ) : null,
              )}
            </div>
          ) : null)}
        {paginationBar}
      </div>
    );
  }

  // Vue desktop - Tableau
  return (
    <div className={tableStyles.shell}>
      <div className={tableStyles.scroll}>
        <table className={tableStyles.table}>
          <thead className={tableStyles.thead}>
            <tr className={tableStyles.headRow}>
              {selectable ? (
                <th className={cn(tableStyles.th, "w-10 pr-0")}>
                  {selectHeader}
                </th>
              ) : null}
              {columns.map((column, index) => (
                <th key={index} className={tableStyles.th}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((item, index) => {
              const rowId = resolveId(item, index);
              const checked = selectedSet.has(rowId);
              return (
              <tr
                key={rowId}
                data-state={checked ? "selected" : undefined}
                className={tableStyles.row}
              >
                {selectable ? (
                  <td className={cn(tableStyles.td, "w-10 pr-0")}>
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(value) =>
                        toggleOne(rowId, value === true)
                      }
                      aria-label="Sélectionner la ligne"
                    />
                  </td>
                ) : null}
                {columns.map((column, columnIndex) => (
                  <td key={columnIndex} className={tableStyles.td}>
                    {column.cell(item)}
                  </td>
                ))}
              </tr>
              );
            })}
          </tbody>
          {footerCells?.length ? <TableFooterRow cells={footerCells} /> : null}
        </table>
      </div>
      {paginationBar ? <div className="px-4 pb-3">{paginationBar}</div> : null}
    </div>
  );
} 