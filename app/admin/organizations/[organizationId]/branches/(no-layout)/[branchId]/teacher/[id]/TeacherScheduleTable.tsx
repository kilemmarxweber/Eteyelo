"use client";

import React, { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { weekdayLabel } from "@/lib/reports/document-locale";
import { normalizeUserLocale } from "@/lib/user-locale";

/* =========================
   TYPES
========================= */
export type TeacherScheduleUI = {
  id: string;
  cours: { nameCours: string } | null;
  classe: { codeClasse: string } | null;
  Schedule: {
    id: string;
    day: string;
    hour: Date;
  }[];
};

type Props = {
  teaching?: TeacherScheduleUI[];
  hoursFromProps?: string[];
  /** Jours ouvrables de la vacation (défaut Lun–Sam). */
  workingDays?: string[];
};

/* =========================
   DAYS
========================= */
const DEFAULT_DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

/* =========================
   FORMAT HOUR
========================= */
function formatHour(hour: Date) {
  const d = new Date(hour);
  if (isNaN(d.getTime())) return "—";
  return d.toISOString().substring(11, 16);
}

/* =========================
   GET END HOUR (NEW)
========================= */
function getEndHour(start: string, duration = 60) {
  const [h, m] = start.split(":").map(Number);
  const totalMinutes = h * 60 + m + duration;
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const mm = String(totalMinutes % 60).padStart(2, "0");

  return `${hh}:${mm}`;
}

/* =========================
   COMPONENT
========================= */
export default function TeacherScheduleTable({
  teaching = [],
  hoursFromProps = [],
  workingDays,
}: Props) {
  const t = useTranslations("users.teachers.schedule");
  const tHours = useTranslations("users.teachers.globalSchedule");
  const locale = normalizeUserLocale(useLocale());
  const DAYS =
    workingDays && workingDays.length > 0 ? workingDays : DEFAULT_DAYS;
  /* =========================
     FLATTEN SCHEDULE
  ========================= */
  const COURSE_DURATION = 45;
  const schedules = useMemo(() => {
    const list: {
      day: string;
      hourStart: string;
      hourEnd: string;
      cours: string;
      classe: string;
    }[] = [];

    if (!Array.isArray(teaching)) return list;

    teaching.forEach((t) => {
      t.Schedule?.forEach((s) => {
        const start = formatHour(s.hour);

        const end = getEndHour(start, COURSE_DURATION);

        list.push({
          day: s.day,
          hourStart: start,
          hourEnd: end,
          cours: t.cours?.nameCours ?? "—",
          classe: t.classe?.codeClasse ?? "—",
        });
      });
    });

    return list;
  }, [teaching]);

  /* =========================
     UNIQUE HOURS
  ========================= */
  const hours = useMemo(() => {
    const set = new Set<string>();
    schedules.forEach((s) => set.add(s.hourStart));
    if (set.size === 0 && hoursFromProps.length) return hoursFromProps;
    return Array.from(set).sort();
  }, [schedules, hoursFromProps]);

  /* =========================
     GET CELL
  ========================= */
  const getCell = (day: string, hour: string) =>
    schedules.find((s) => s.day === day && s.hourStart === hour);

  return (
    <div className="overflow-auto rounded-xl border">
      <Table>
        {/* HEADER */}
        <TableHeader>
          <TableRow>
            <TableHead className="w-[140px]">{tHours("hoursColumn")}</TableHead>
            {DAYS.map((day) => (
              <TableHead key={day} className="text-center">
                {weekdayLabel(day, locale)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        {/* BODY */}
        <TableBody>
          {hours.length === 0 ? (
            <TableRow>
              <TableCell colSpan={DAYS.length + 1} className="text-center text-muted-foreground">
                {t("noSchedule")}
              </TableCell>
            </TableRow>
          ) : (
            hours.map((hour) => (
              <TableRow key={hour}>
                {/* TIME RANGE */}
                <TableCell className="font-semibold text-foreground">
                  {hour}{" "}
                  <span className="text-muted-foreground">
                    → {getEndHour(hour, COURSE_DURATION)}
                  </span>
                </TableCell>

                {/* DAYS */}
                {DAYS.map((day) => {
                  const cell = getCell(day, hour);

                  return (
                    <TableCell key={`${day}-${hour}`} className="h-14">
                      {cell && (
                        <div className="text-sm">
                          <p className="font-medium text-foreground">
                            {cell.cours}
                          </p>
                          <p className="text-xs text-muted-foreground">{cell.classe}</p>
                        </div>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
