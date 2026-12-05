"use client";

import { Table } from "@tanstack/react-table";

import { IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { DataTableViewOptions } from "@/components/data-table-view-options";
import { DeleteClassesDialog } from "./delete-Classe-dialog";
import { IClasse } from "@/src/interfaces/Classe";

import { useEffect, useState } from "react";
import { IOption } from "@/src/interfaces/Option";
import { DataTableFacetedFilter } from "@/components/data-table-faceted-filter";
import { ICreneau } from "@/src/interfaces/creneau";
import { getCreneauxAction } from "../../creneau/creneau.action";
import { getOptionsAction } from "../../option/option.action";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  showOptionFilter?: boolean;
  canManage?: boolean;
}

export function DataTableToolbar<TData>({
  table,
  showOptionFilter = true,
  canManage = false,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const selectedClasses = table
    .getFilteredSelectedRowModel()
    .rows.map((row) => row.original as IClasse);
  const [options, setOptions] = useState<IOption[]>([]);
  const [creneaux, setCreneaux] = useState<ICreneau[]>([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [rawOptions, err] = await getOptionsAction();
        if (err) {
          throw new Error("Failed to fetch options");
        }
        setOptions(rawOptions);
      } catch (error) {
        console.error(error);
      }
    };
    const fetchCreneaux = async () => {
      try {
        const [rawCreneaux, err] = await getCreneauxAction({});
        if (err) {
          throw err.message;
        }
        setCreneaux(rawCreneaux);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCreneaux();
    if (showOptionFilter) {
      fetchOptions();
    }
  }, [showOptionFilter]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        <SearchInput
          placeholder="Rechercher une classe…"
          value={
            (table.getColumn("nameClasse")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("nameClasse")?.setFilterValue(event.target.value)
          }
          className="h-9 w-[180px] lg:w-[280px]"
        />
        {showOptionFilter && table.getColumn("nameOption") && (
          <DataTableFacetedFilter
            column={table.getColumn("nameOption")}
            title="Option"
            options={options.map((option) => ({
              label: option.nameOption,
              value: option.nameOption,
            }))}
            value={
              (table.getColumn("nameOption")?.getFilterValue() as string) ??
              "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("nameOption")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          />
        )}
        {table.getColumn("nameCreneau") && (
          <DataTableFacetedFilter
            column={table.getColumn("nameCreneau")}
            title="Vacation"
            options={creneaux.map((creneau) => ({
              label: creneau.nameCreneau,
              value: creneau.nameCreneau,
            }))}
            value={
              (table.getColumn("nameCreneau")?.getFilterValue() as string) ??
              "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("nameCreneau")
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
      <div className="flex items-center gap-2">
        {canManage && selectedClasses.length > 0 ? (
          <DeleteClassesDialog
            Classes={selectedClasses}
            permanent
            onSuccess={() => table.resetRowSelection()}
          />
        ) : null}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
