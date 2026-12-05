"use client";

import { Result } from "@/lib/types";
import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Eye, FileText, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Fragment } from "react";

export default function ResultTable({
  data,
  totalPercentage,
  rank,
  totalStudent,
  sexeStats,
}: {
  data: Result[];
  totalPercentage: string;
  rank: number | null;
  totalStudent: number | null;
  sexeStats: any;
}) {
  const params = useParams<{ organizationId: string; branchId: string }>();
  const organizationId = params.organizationId;
  const branchId = params.branchId;
  const resultsBaseHref =
    organizationId && branchId
      ? `/admin/organizations/${organizationId}/branches/${branchId}/results`
      : null;

  const subjectsData = data;

  const columns: ColumnDef<Result>[] = [
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => (
        <span>
          {row.original.TypeFiche ? (
            <span className="text-primary flex items-center gap-1">
              {row.original.name}
              <FileText size={16} className="text-destructive" />
            </span>
          ) : resultsBaseHref ? (
            <Link
              href={`${resultsBaseHref}/${encodeURIComponent(
                row.original.name,
              )}?studentId=${encodeURIComponent(
                row.original.studentId ?? row.original.id,
              )}&period=${encodeURIComponent(row.original.periodName)}`}
              className="font-medium text-primary hover:underline"
            >
              {row.original.name}
            </Link>
          ) : (
            <span className="font-medium">{row.original.name}</span>
          )}
        </span>
      ),
    },
    { accessorKey: "date", header: "Échéance" },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) =>
        row.original.status ? (
          <span className="rounded-full bg-primary/14 px-2 py-1 text-xs">
            {row.original.status}
          </span>
        ) : null,
    },
    {
      accessorKey: "note",
      header: "Note",
      cell: ({ row }) => {
        const note = row.original.note;
        return (
          <span
            className={
              note >= row.original.total / 2
                ? "font-medium text-success-ink"
                : "font-medium text-destructive"
            }
          >
            {note}
          </span>
        );
      },
    },
    { accessorKey: "total", header: "Sur" },
    {
      accessorKey: "action",
      header: "",
      cell: ({ row }) =>
        row.original.TypeFiche ? (
          <span className="flex items-center gap-1 text-primary">
            {row.original.Comment}
          </span>
        ) : resultsBaseHref ? (
          <div className="flex items-center justify-end gap-3">
            <Link
              href={`${resultsBaseHref}/${encodeURIComponent(
                row.original.name,
              )}?studentId=${encodeURIComponent(
                row.original.studentId ?? row.original.id,
              )}&period=${encodeURIComponent(row.original.periodName)}`}
              title="Voir les interventions"
              className="text-primary hover:text-primary"
            >
              <Eye size={16} />
            </Link>
            <MessageSquare size={16} className="cursor-pointer text-success" />
          </div>
        ) : null,
    },
  ];

  const table = useReactTable({
    data: subjectsData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const totalScore = data.reduce((a, b) => a + b.note, 0);
  const totalMax = data.reduce((a, b) => a + b.total, 0);

  const finalPercentage =
    totalMax > 0 ? ((totalScore / totalMax) * 100).toFixed(1) : "0.0";

  const groupedByType = data.reduce(
    (acc, item) => {
      const key = `${item.TypeFiche}`;

      if (!acc[key]) {
        acc[key] = {
          totalNote: 0,
          totalMax: 0,
        };
      }

      acc[key].totalNote += item.note;
      acc[key].totalMax += item.total;

      return acc;
    },
    {} as Record<string, { totalNote: number; totalMax: number }>,
  );

  return (
    <table className="mb-4 w-full text-left text-sm">
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id} className="border-b">
            {headerGroup.headers.map((header) => (
              <th key={header.id} className="h-10 px-3 align-middle font-medium text-foreground">
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className="border-border border-b transition-colors hover:bg-muted/40">
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="px-3 py-2.5">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>

      <tfoot className="border-t border-border bg-muted/50 text-sm">
        {[
          "Place d'élève",
          "Sexe",
          "Tests Standardisés",
          "Assignments",
          "Exercices",
          "Veilles",
          "evaluations",
          "Discipline",
          "Rétrospectives",
        ].map((label, i) => {
          const group = groupedByType[label];

          const totalNote = group?.totalNote ?? 0;
          const groupMax = group?.totalMax ?? 0;

          let displayValue: string = "NA";

          if (label === "Place d'élève") {
            if (!rank || !totalStudent) {
              displayValue = "NA";
            } else {
              const studentSexe = data?.[0]?.sexe;
              const isFemale = studentSexe === "F";
              const suffix = rank === 1 ? (isFemale ? "ère" : "er") : "ème";

              displayValue = `${rank}${suffix} / ${totalStudent}`;
            }
          }

          if (label === "Sexe") {
            return (
              <Fragment key="sex-block">
                <tr key="sex-m" className="border-border border-b transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5 font-medium text-foreground">Sexe (M)</td>
                  <td />
                  <td />
                  <td className="px-3 py-2.5 text-right font-medium text-foreground">
                    {sexeStats.M.percent}%
                    <div className="text-[10px] text-primary">
                      Réussite: {sexeStats.M.successRate}%
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right text-muted-foreground">
                    {sexeStats.M.count} élèves
                  </td>
                </tr>

                <tr key="sex-f" className="border-border border-b transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5 font-medium text-foreground">Sexe (F)</td>
                  <td />
                  <td />
                  <td className="px-3 py-2.5 text-right font-medium text-foreground">
                    {sexeStats.F.percent}%
                    <div className="text-[10px] text-pink-500">
                      Réussite: {sexeStats.F.successRate}%
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right text-muted-foreground">
                    {sexeStats.F.count} élèves
                  </td>
                </tr>
              </Fragment>
            );
          }

          return (
            <tr key={i} className="border-border border-b last:border-none transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5 font-medium text-foreground">{label}</td>
              <td />
              <td />
              <td className="px-3 py-2.5 text-right font-medium text-foreground">
                {displayValue}
              </td>
              <td className="px-3 py-2.5 text-right text-muted-foreground">
                {groupMax > 0
                  ? `${totalNote.toFixed(2)} / ${groupMax.toFixed(2)}`
                  : "0,00 / 0,00"}
              </td>
            </tr>
          );
        })}

        <tr className="border-t border-border bg-muted/30 text-base font-semibold">
          <td className="px-3 py-2.5">Total</td>
          <td />
          <td />
          <td className="px-3 py-2.5 text-right">{finalPercentage}%</td>
          <td className="px-3 py-2.5 text-right">
            <span
              className={
                totalScore < totalMax / 2
                  ? "font-semibold text-destructive"
                  : "font-semibold text-success-ink"
              }
            >
              {totalScore.toFixed(1)}
            </span>{" "}
            / {totalMax.toFixed(0)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
