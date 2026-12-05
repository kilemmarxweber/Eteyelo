"use client";

import { Table } from "@tanstack/react-table";

import { IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableViewOptions } from "@/components/data-table-view-options";

import { DataTableFacetedFilter } from "@/components/data-table-faceted-filter";
import { useBranchPeopleLabels } from "@/hooks/use-branch-people-labels";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

const sexe = [
  {
    value: "masculin",
    label: "Masculin",
  },
  {
    value: "feminin",
    label: "Feminin",
  },
];
export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const peopleLabels = useBranchPeopleLabels();
  const isFiltered = table.getState().columnFilters.length > 0;

  // Fonction de transformation

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        <Input
          placeholder={peopleLabels.searchPlaceholder}
          value={
            (table.getColumn("username")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("username")?.setFilterValue(event.target.value)
          }
          className="h-9 w-[180px] lg:w-[280px]"
        />

        {table.getColumn("sexe") && (
          <DataTableFacetedFilter
            column={table.getColumn("sexe")}
            title="Sexe"
            options={sexe}
            value={
              (table.getColumn("sexe")?.getFilterValue() as string) ?? "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("sexe")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          />
        )}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-9 px-2 lg:px-3"
          >
            Reset
            <IconX className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  );
}
