"use client";

import { useEffect, useMemo, useState } from "react";
import { IconListDetails } from "@tabler/icons-react";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { intlLocaleFromUserLocale, normalizeUserLocale } from "@/lib/user-locale";
import type { AttendanceReportRow } from "../attendance-report-types";

const PAGE_SIZE = 10;

function statusVariant(status: AttendanceReportRow["status"]) {
  switch (status) {
    case "PRESENT":
      return "success" as const;
    case "ABSENT":
      return "destructive" as const;
    case "LATE":
      return "warning" as const;
    default:
      return "secondary" as const;
  }
}

export function AttendanceDetailTable({ rows }: { rows: AttendanceReportRow[] }) {
  const t = useTranslations("attendance");
  const locale = intlLocaleFromUserLocale(normalizeUserLocale(useLocale()));
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  useEffect(() => {
    setPage(0);
  }, [rows]);

  const pageRows = useMemo(
    () =>
      rows.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE),
    [rows, safePage],
  );
  const from = rows.length === 0 ? 0 : safePage * PAGE_SIZE + 1;
  const to = Math.min(rows.length, (safePage + 1) * PAGE_SIZE);

  return (
    <Card className="overflow-hidden border-0 shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-2">
          <IconListDetails size={18} className="text-primary" />
          <h3 className="font-semibold">{t("detailTable.title")}</h3>
        </div>
        <span className="text-sm text-muted-foreground">
          {rows.length} {t("stats.records")}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left bg-muted/50">
            <tr>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.date")}
              </th>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.agent")}
              </th>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.role")}
              </th>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.status")}
              </th>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.arrival")}
              </th>
              <th className="h-10 px-3 align-middle font-medium text-foreground">
                {t("detailTable.columns.departure")}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-8 text-center text-muted-foreground"
                >
                  {t("detailTable.empty")}
                </td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr key={row.id} className="border-border border-t transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5 align-top">
                    <p className="font-semibold">
                      {new Date(row.date).toLocaleDateString(locale)}
                    </p>
                    <p className="text-xs text-muted-foreground">{row.dayLabel}</p>
                  </td>
                  <td className="px-3 py-2.5 align-top">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-primary/14 text-sm font-bold text-primary">
                        {row.agentInitials}
                      </div>
                      <div>
                        <p className="font-semibold">{row.agentName}</p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {row.agentId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 align-top capitalize">{row.poste}</td>
                  <td className="px-3 py-2.5 align-top">
                    <Badge variant={statusVariant(row.status)}>
                      {row.statusLabel}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 align-top font-mono">
                    {row.arrival ?? "--:--:--"}
                  </td>
                  <td className="px-3 py-2.5 align-top font-mono">
                    {row.departure ?? "--:--:--"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3">
        <div className="text-sm text-muted-foreground">
          {t("detailTable.pagination.rows", {
            from,
            to,
            total: rows.length,
          })}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setPage((value) => Math.max(0, value - 1))}
            disabled={safePage === 0 || rows.length === 0}
          >
            {t("detailTable.pagination.previous")}
          </Button>
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium">
              {t("detailTable.pagination.page")}
            </span>
            <span className="text-sm">
              {safePage + 1} {t("detailTable.pagination.of")} {totalPages}
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setPage((value) => value + 1)}
            disabled={safePage + 1 >= totalPages || rows.length === 0}
          >
            {t("detailTable.pagination.next")}
          </Button>
        </div>
      </div>
    </Card>
  );
}
