"use client";

import { useCallback, useEffect, useMemo, useRef, useState, Fragment } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  IconRefresh,
  IconFileInvoice,
  IconCheck,
  IconCash,
  IconSettings,
  IconTrash,
  IconCalculator,
  IconFileTypePdf,
  IconFileSpreadsheet,
} from "@tabler/icons-react";

import { Button } from "@/components/custom/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SalaryCreditsClient from "../credits/credits-client";
import PayrollNotificationLogs from "./payroll-notification-logs";
import SessionPaymentClient from "./session-payment-client";
import { exportPayrollRegisterPdf } from "./export-payroll-register-pdf";
import { exportPayrollRegisterExcel } from "./export-payroll-register-excel";
import { formatPayrollHoursValue } from "@/lib/payroll/payslip-hours";
import type { SchoolReportContext } from "@/lib/reports/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import {
  canComputePayroll,
  canPayPayroll,
  canValidatePayroll,
} from "@/lib/auth/session-roles";
import { calendarYearForSchoolMonth } from "@/lib/payroll/calendar-year";
import { formatPayrollAmount } from "@/lib/reports/format-amount";
import { parsePersonnelScales, type PersonnelScale } from "@/lib/payroll/personnel-scales";
import { orgRoleLabel } from "@/lib/org-role-labels";
import {
  getTeacherPayslipsAction,
  getPayrollSchoolYearsAction,
  getPayrollCashSnapshotAction,
  payTeacherPayslipAction,
  payAllTeacherPayslipsAction,
  recalculateTeacherPayslipsAction,
  deleteTeacherPayslipsAction,
  getPayrollPolicyAction,
  updatePayrollPolicyAction,
  validateTeacherPayslipAction,
  validateAllTeacherPayslipsAction,
  getPayrollReportContextAction,
} from "../payroll.action";

type PayrollTab = "brouillon" | "bareme" | "credit" | "logs" | "seances";

function readPayrollTab(): PayrollTab {
  if (typeof window === "undefined") return "brouillon";
  const value = new URLSearchParams(window.location.search).get("tab");
  if (
    value === "bareme" ||
    value === "credit" ||
    value === "brouillon" ||
    value === "logs" ||
    value === "seances"
  ) {
    return value;
  }
  return "brouillon";
}

type PayslipRow = {
  id: string;
  teacherId: string | null;
  branchMemberId: string;
  agentKind: string;
  teacherName: string;
  employmentKind: string;
  contractLabel: string;
  branchName: string;
  classes: string[];
  classSummary: string;
  cycles: string[];
  cycleGroup: string;
  cycleLabel: string;
  year: number;
  month: number;
  currency: string;
  gross: number;
  deductions: number;
  net: number;
  lostMinutes: number;
  difference: number;
  status: string;
  sessions: number;
  hours: number | null;
};

type CashSnapshot = {
  currency: string;
  incomeTotal: number;
  expenseTotal: number;
  cashNet: number;
  payrollConsume: number;
  payrollGross: number;
  payrollDeductions: number;
  remainingAfterPayroll: number;
  unpaidCount: number;
};

type Policy = {
  secondarySessionMinutes: number;
  primarySessionMinutes: number;
  maternelleSessionMinutes: number;
  secondaryHourlyRate: number;
  secondaryMatriculePrimePercent: number;
  secondaryNonMatriculeSessionRate: number;
  primaryMatriculeMonthly: number;
  primaryNonMatriculeMonthly: number;
  maternelleMatriculeMonthly: number;
  maternelleNonMatriculeMonthly: number;
  personnelDayMinutes: number;
  personnelScales: PersonnelScale[];
  lateGraceMinutes: number;
  notifyByEmail: boolean;
};

function toPolicyForm(row: {
  secondarySessionMinutes: number;
  primarySessionMinutes: number;
  maternelleSessionMinutes: number;
  secondaryHourlyRate: number;
  secondaryMatriculePrimePercent: number;
  secondaryNonMatriculeSessionRate: number;
  primaryMatriculeMonthly: number;
  primaryNonMatriculeMonthly: number;
  maternelleMatriculeMonthly: number;
  maternelleNonMatriculeMonthly: number;
  personnelDayMinutes: number;
  personnelScales: unknown;
  lateGraceMinutes: number;
  notifyByEmail: boolean;
}): Policy {
  return {
    secondarySessionMinutes: row.secondarySessionMinutes,
    primarySessionMinutes: row.primarySessionMinutes,
    maternelleSessionMinutes: row.maternelleSessionMinutes,
    secondaryHourlyRate: row.secondaryHourlyRate,
    secondaryMatriculePrimePercent: row.secondaryMatriculePrimePercent,
    secondaryNonMatriculeSessionRate: row.secondaryNonMatriculeSessionRate,
    primaryMatriculeMonthly: row.primaryMatriculeMonthly,
    primaryNonMatriculeMonthly: row.primaryNonMatriculeMonthly,
    maternelleMatriculeMonthly: row.maternelleMatriculeMonthly,
    maternelleNonMatriculeMonthly: row.maternelleNonMatriculeMonthly,
    personnelDayMinutes: row.personnelDayMinutes,
    personnelScales: parsePersonnelScales(row.personnelScales),
    lateGraceMinutes: row.lateGraceMinutes,
    notifyByEmail: row.notifyByEmail,
  };
}

type SchoolYearOption = {
  id: string;
  nameYear: string;
  startYear: string;
  endYear: string;
  isCurrentYear: boolean;
};

function formatAmount(value: number, currency: string, _localeTag?: string) {
  return formatPayrollAmount(value, currency);
}

function statusLabel(status: string, t: ReturnType<typeof useTranslations>) {
  return (
    {
      DRAFT: t("status.draft"),
      VALIDATED: t("status.validated"),
      PAID: t("status.paid"),
      CANCELLED: t("status.cancelled"),
    }[status] ?? status
  );
}

function isDeletable(status: string) {
  return status === "DRAFT" || status === "VALIDATED";
}

const CYCLE_BADGE: Record<string, string> = {
  MATERNELLE: "border-pink-300/70 bg-pink-50 text-pink-800 dark:bg-pink-950/40 dark:text-pink-300",
  PRIMAIRE: "border-info/25 bg-info/8 text-info-ink",
  SECONDAIRE: "border-indigo-300/70 bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300",
  MIXTE: "border-violet-300/70 bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
  PERSONNEL: "border-warning/25 bg-warning/8 text-warning-ink",
  AUTRE: "border-border bg-muted text-foreground",
};

export default function PayrollClient() {
  const t = useTranslations("finance.payroll");
  const locale = useLocale();
  const localeTag =
    locale === "fr" ? "fr-FR" : locale === "pt" ? "pt-PT" : "en-US";
  const params = useParams<{ organizationId: string; branchId: string }>();
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const now = new Date();
  const [tab, setTab] = useState<PayrollTab>("brouillon");
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [schoolYears, setSchoolYears] = useState<SchoolYearOption[]>([]);
  const [schoolYearId, setSchoolYearId] = useState("");
  const [rows, setRows] = useState<PayslipRow[]>([]);
  const [cash, setCash] = useState<CashSnapshot | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [policy, setPolicy] = useState<Policy | null>(null);
  const [payrollCaps, setPayrollCaps] = useState({
    compute: false,
    validate: false,
    pay: false,
  });
  const [hydrated, setHydrated] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "excel" | null>(null);
  const [branding, setBranding] = useState<SchoolReportContext | null>(null);
  const loadRequestRef = useRef(0);
  const autoGeneratedKeyRef = useRef("");
  const months = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) =>
        new Date(2020, index, 1).toLocaleString(localeTag, { month: "long" }),
      ),
    [localeTag],
  );
  const cycleLabels: Record<string, string> = {
    MATERNELLE: t("cycles.MATERNELLE"),
    PRIMAIRE: t("cycles.PRIMAIRE"),
    SECONDAIRE: t("cycles.SECONDAIRE"),
    ATELIER: t("cycles.ATELIER"),
    CENTRE_FORMATION: t("cycles.CENTRE_FORMATION"),
    UNIVERSITE: t("cycles.UNIVERSITE"),
    MIXTE: t("cycles.MIXTE"),
    PERSONNEL: t("cycles.PERSONNEL"),
    AUTRE: t("cycles.AUTRE"),
  };

  useEffect(() => {
    setHydrated(true);
    setTab(readPayrollTab());
  }, []);

  function selectTab(value: string) {
    const next: PayrollTab =
      (value === "bareme" ||
        value === "credit" ||
        value === "logs" ||
        value === "seances") &&
      isManager
        ? value
        : "brouillon";
    setTab(next);
    const search = new URLSearchParams(
      typeof window === "undefined" ? "" : window.location.search,
    );
    if (next === "brouillon") search.delete("tab");
    else search.set("tab", next);
    const query = search.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const load = useCallback(async () => {
    const requestId = ++loadRequestRef.current;
    setLoading(true);
    const [[result, error], [cashResult]] = await Promise.all([
      getTeacherPayslipsAction({
        year,
        month,
        schoolYearId: schoolYearId || undefined,
      }),
      getPayrollCashSnapshotAction({
        year,
        month,
        schoolYearId: schoolYearId || undefined,
      }),
    ]);
    if (requestId !== loadRequestRef.current) return;
    if (error) toast.error(error.message);
    else {
      const nextRows = (result ?? []) as PayslipRow[];
      setRows(nextRows);
      setSelectedIds((current) => {
        const valid = new Set(nextRows.map((row) => row.id));
        return new Set([...current].filter((id) => valid.has(id)));
      });
    }
    if (cashResult) setCash(cashResult as CashSnapshot);
    setLoading(false);
  }, [month, schoolYearId, year]);

  useEffect(() => {
    if (!schoolYearId) return;
    void load();
  }, [load, schoolYearId]);

  useEffect(() => {
    void getPayrollPolicyAction().then(([result, error]) => {
      if (!error && result) {
        setPayrollCaps({
          compute: Boolean(result.canCompute),
          validate: Boolean(result.canValidate),
          pay: Boolean(result.canPay),
        });
        if (result.canCompute && "secondarySessionMinutes" in result) {
          setPolicy(
            toPolicyForm(result as Parameters<typeof toPolicyForm>[0]),
          );
        }
      }
    });
  }, []);

  useEffect(() => {
    void getPayrollSchoolYearsAction().then(([result, error]) => {
      if (error) {
        toast.error(error.message);
        setLoading(false);
        return;
      }

      const options = (result ?? []) as SchoolYearOption[];
      setSchoolYears(options);
      const current = options.find((schoolYear) => schoolYear.isCurrentYear) ?? options[0];
      if (current) {
        setSchoolYearId(current.id);
        setYear(calendarYearForSchoolMonth(current, month));
      } else {
        setLoading(false);
      }
    });
  }, []);

  const isManager = useMemo(
    () => hydrated && !isPending && (canComputePayroll(session) || payrollCaps.compute),
    [hydrated, isPending, session, payrollCaps.compute],
  );
  const canValidate = useMemo(
    () => hydrated && !isPending && (canValidatePayroll(session) || payrollCaps.validate),
    [hydrated, isPending, session, payrollCaps.validate],
  );
  const canPay = useMemo(
    () => hydrated && !isPending && (canPayPayroll(session) || payrollCaps.pay),
    [hydrated, isPending, session, payrollCaps.pay],
  );

  useEffect(() => {
    if (!hydrated || isPending || isManager) return;
    if (
      tab !== "credit" &&
      tab !== "logs" &&
      tab !== "bareme" &&
      tab !== "seances"
    ) {
      return;
    }
    setTab("brouillon");
    const search = new URLSearchParams(window.location.search);
    search.delete("tab");
    const query = search.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [hydrated, isManager, isPending, pathname, router, tab]);

  const deletableRows = useMemo(
    () => rows.filter((row) => isDeletable(row.status)),
    [rows],
  );
  const selectedRows = useMemo(
    () => rows.filter((row) => selectedIds.has(row.id)),
    [rows, selectedIds],
  );
  const selectedDeletable = useMemo(
    () => selectedRows.filter((row) => isDeletable(row.status)),
    [selectedRows],
  );
  const draftRows = useMemo(
    () => rows.filter((row) => row.status === "DRAFT"),
    [rows],
  );
  const validatedRows = useMemo(
    () => rows.filter((row) => row.status === "VALIDATED"),
    [rows],
  );
  const selectedDrafts = useMemo(
    () => selectedRows.filter((row) => row.status === "DRAFT"),
    [selectedRows],
  );
  const selectedValidated = useMemo(
    () => selectedRows.filter((row) => row.status === "VALIDATED"),
    [selectedRows],
  );
  const allDeletableSelected =
    deletableRows.length > 0 &&
    deletableRows.every((row) => selectedIds.has(row.id));

  const listCurrency = cash?.currency ?? rows[0]?.currency ?? "USD";
  const totals = useMemo(() => {
    const gross = rows.reduce((sum, row) => sum + row.gross, 0);
    const net = rows.reduce((sum, row) => sum + row.net, 0);
    const lost = rows.reduce((sum, row) => sum + row.deductions, 0);
    const lostMinutes = rows.reduce((sum, row) => sum + row.lostMinutes, 0);
    const hours = rows.reduce(
      (sum, row) => sum + (row.hours != null && row.hours > 0 ? row.hours : 0),
      0,
    );
    return {
      gross,
      net,
      lost,
      lostMinutes,
      hours: Math.round(hours * 10) / 10,
      difference: gross - net,
    };
  }, [rows]);

  const groupedRows = useMemo(() => {
    const groups: Array<{ cycleGroup: string; label: string; rows: PayslipRow[] }> = [];
    for (const row of rows) {
      const last = groups[groups.length - 1];
      if (last && last.cycleGroup === row.cycleGroup) {
        last.rows.push(row);
      } else {
        groups.push({
          cycleGroup: row.cycleGroup,
          label: cycleLabels[row.cycleGroup] ?? row.cycleGroup,
          rows: [row],
        });
      }
    }
    return groups;
  }, [rows]);

  function toggleRow(id: string, checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleAllDeletable(checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current);
      for (const row of deletableRows) {
        if (checked) next.add(row.id);
        else next.delete(row.id);
      }
      return next;
    });
  }

  async function recalculate(branchMemberIds?: string[]) {
    setWorking(true);
    const [result, error] = await recalculateTeacherPayslipsAction({
      year,
      month,
      schoolYearId: schoolYearId || undefined,
      ...(branchMemberIds && branchMemberIds.length > 0 ? { branchMemberIds } : {}),
    });
    if (error) toast.error(error.message);
    else {
      if (result?.missingExchangeRate) {
        toast.warning(
          t("toast.noRateDraft"),
        );
      }
      if (result?.skippedPaid) {
        toast.warning(
          t("toast.skippedPaid", { count: result.skippedPaid }),
        );
      }
      if (result?.skippedNoForfait) {
        toast.warning(
          t("toast.skippedNoForfait", { count: result.skippedNoForfait }),
        );
      }
      toast.success(t("toast.generated", { count: result?.count ?? 0 }));
      setSelectedIds(new Set());
      await load();
    }
    setWorking(false);
  }

  useEffect(() => {
    if (!hydrated || isPending || !isManager) return;
    if (tab !== "brouillon") return;
    if (!schoolYearId || loading || working) return;
    if (rows.length > 0) return;
    const key = `${schoolYearId}:${year}:${month}`;
    if (autoGeneratedKeyRef.current === key) return;
    autoGeneratedKeyRef.current = key;

    void (async () => {
      setWorking(true);
      const [result, error] = await recalculateTeacherPayslipsAction({
        year,
        month,
        schoolYearId,
      });
      if (error) {
        toast.error(error.message);
      } else if ((result?.count ?? 0) > 0) {
        if (result?.missingExchangeRate) {
          toast.warning(t("toast.noRateDraft"));
        }
        toast.success(t("toast.generated", { count: result.count }));
        await load();
      }
      setWorking(false);
    })();
  }, [
    hydrated,
    isPending,
    isManager,
    tab,
    schoolYearId,
    loading,
    working,
    rows.length,
    year,
    month,
    load,
    t,
  ]);

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [pendingDeleteTarget, setPendingDeleteTarget] = useState<{
    payslipIds?: string[];
    scopeLabel: string;
  } | null>(null);
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);
  const [pendingBulk, setPendingBulk] = useState<{
    kind: "validate" | "pay";
    payslipIds?: string[];
    count: number;
    netTotal: number;
  } | null>(null);

  function requestDeletePayslips(payslipIds?: string[]) {
    const count = payslipIds?.length ?? 0;
    const scope =
      count > 0
        ? count === 1
          ? t("delete.selectedOne")
          : t("delete.selectedMany", { count })
        : t("delete.allScope");
    setPendingDeleteTarget({ payslipIds, scopeLabel: scope });
    setDeleteConfirmOpen(true);
  }

  async function executePendingDelete() {
    if (!pendingDeleteTarget) return;
    const { payslipIds } = pendingDeleteTarget;
    setDeleteConfirmOpen(false);
    setWorking(true);
    const [result, error] = await deleteTeacherPayslipsAction({
      year,
      month,
      schoolYearId: schoolYearId || undefined,
      ...(payslipIds && payslipIds.length > 0 ? { payslipIds } : {}),
    });
    if (error) toast.error(error.message);
    else {
      toast.success(t("toast.deletedPayslips", { count: result?.count ?? 0 }));
      setSelectedIds(new Set());
      await load();
    }
    setPendingDeleteTarget(null);
    setWorking(false);
  }

  function requestBulkValidate(payslipIds?: string[]) {
    const targets = payslipIds?.length
      ? draftRows.filter((row) => payslipIds.includes(row.id))
      : draftRows;
    if (targets.length === 0) {
      toast.error(t("toast.noDraftToValidate"));
      return;
    }
    setPendingBulk({
      kind: "validate",
      payslipIds,
      count: targets.length,
      netTotal: targets.reduce((sum, row) => sum + row.net, 0),
    });
    setBulkConfirmOpen(true);
  }

  function requestBulkPay(payslipIds?: string[]) {
    const targets = payslipIds?.length
      ? validatedRows.filter((row) => payslipIds.includes(row.id))
      : validatedRows;
    if (targets.length === 0) {
      toast.error(t("toast.noValidatedToPay"));
      return;
    }
    setPendingBulk({
      kind: "pay",
      payslipIds,
      count: targets.length,
      netTotal: targets.reduce((sum, row) => sum + row.net, 0),
    });
    setBulkConfirmOpen(true);
  }

  async function executePendingBulk() {
    if (!pendingBulk) return;
    const { kind, payslipIds } = pendingBulk;
    setBulkConfirmOpen(false);
    setWorking(true);
    const payload = {
      year,
      month,
      schoolYearId: schoolYearId || undefined,
      ...(payslipIds && payslipIds.length > 0 ? { payslipIds } : {}),
    };
    if (kind === "validate") {
      const [result, error] = await validateAllTeacherPayslipsAction(payload);
      if (error) toast.error(error.message);
      else {
        if (result?.skippedNoRate) {
          toast.warning(t("toast.skippedNoRate", { count: result.skippedNoRate }));
        }
        toast.success(t("toast.validated", { count: result?.count ?? 0 }));
        setSelectedIds(new Set());
        await load();
      }
    } else {
      const [result, error] = await payAllTeacherPayslipsAction(payload);
      if (error) toast.error(error.message);
      else {
        toast.success(
          t("toast.paid", { count: result?.count ?? 0 }),
        );
        setSelectedIds(new Set());
        await load();
      }
    }
    setPendingBulk(null);
    setWorking(false);
  }

  function handleSchoolYearChange(value: string) {
    const selected = schoolYears.find((schoolYear) => schoolYear.id === value);
    setSchoolYearId(value);
    setSelectedIds(new Set());
    if (selected) setYear(calendarYearForSchoolMonth(selected, month));
  }

  function handleMonthChange(value: number) {
    setMonth(value);
    setSelectedIds(new Set());
    const selected = schoolYears.find((schoolYear) => schoolYear.id === schoolYearId);
    if (selected) setYear(calendarYearForSchoolMonth(selected, value));
  }

  async function savePolicy() {
    if (!policy) return;
    setWorking(true);
    const [, error] = await updatePayrollPolicyAction(policy);
    if (error) toast.error(error.message);
    else toast.success(t("toast.policySaved"));
    setWorking(false);
  }

  async function exportRegister(kind: "pdf" | "excel") {
    if (rows.length === 0) {
      toast.error(t("toast.noPayslipToExport"));
      return;
    }
    setExporting(kind);
    try {
      let context = branding;
      if (!context) {
        const [fresh, err] = await getPayrollReportContextAction();
        if (err || !fresh) {
          throw new Error(err?.message || t("toast.exportHeaderError"));
        }
        context = fresh;
        setBranding(fresh);
      }
      const schoolYearLabel =
        schoolYears.find((schoolYear) => schoolYear.id === schoolYearId)?.nameYear;
      const payload = {
        month,
        year,
        schoolYearLabel,
      };
      if (kind === "pdf") {
        await exportPayrollRegisterPdf(rows, cash, context, payload);
        toast.success(t("toast.pdfExported"));
      } else {
        await exportPayrollRegisterExcel(rows, cash, context, payload);
        toast.success(t("toast.excelExported"));
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : kind === "pdf"
            ? t("toast.pdfExportFailed")
            : t("toast.excelExportFailed"),
      );
    } finally {
      setExporting(null);
    }
  }

  async function mutate(
    action: (input: { payslipId: string }) => Promise<[unknown, { message: string } | null]>,
    success: string,
    id: string,
  ) {
    setWorking(true);
    const [, error] = await action({ payslipId: id });
    if (error) toast.error(error.message);
    else {
      toast.success(success);
      await load();
    }
    setWorking(false);
  }

  return (
    <Card>
      <CardHeader className="gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>
            {tab === "logs"
              ? t("tabs.logsTitle")
              : tab === "bareme"
                ? t("tabs.scaleTitle")
                : tab === "credit"
                  ? t("tabs.creditsTitle")
                  : tab === "seances"
                    ? t("tabs.sessionsTitle")
                    : isManager
                      ? t("tabs.monthlyTitle")
                      : t("tabs.payslipTitle")}
          </CardTitle>
          {isManager ? (
          <Tabs value={tab} onValueChange={selectTab} className="w-full sm:w-auto">
            <TabsList
              className={cn(
                "grid h-auto min-h-10 w-full border border-primary/20 bg-primary/10 sm:w-auto",
                "grid-cols-2 sm:grid-cols-5",
              )}
            >
              <TabsTrigger
                value="brouillon"
                className="px-4 py-2 text-sm text-primary/70 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {t("tabs.draft")}
              </TabsTrigger>
              <TabsTrigger
                value="bareme"
                className="px-4 py-2 text-sm text-primary/70 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {t("tabs.scale")}
              </TabsTrigger>
              <TabsTrigger
                value="seances"
                className="px-4 py-2 text-sm text-primary/70 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {t("tabs.sessions")}
              </TabsTrigger>
              {isManager ? (
                <TabsTrigger
                  value="credit"
                  className="px-4 py-2 text-sm text-primary/70 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {t("tabs.credits")}
                </TabsTrigger>
              ) : null}
              {isManager ? (
                <TabsTrigger
                  value="logs"
                  className="inline-flex items-center px-4 py-2 text-sm text-primary/70 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {t("tabs.logs")}
                </TabsTrigger>
              ) : null}
            </TabsList>
          </Tabs>
          ) : null}
        </div>
        {tab === "brouillon" ? (
          <>
        <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-[9rem_8rem_minmax(0,1fr)] lg:items-end">
          <label className="space-y-1.5 text-xs font-medium text-muted-foreground" htmlFor="payroll-school-year">
            <span>{t("filters.schoolYear")}</span>
            <select
              id="payroll-school-year"
              className="flex h-8 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-normal text-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
              value={schoolYearId}
              disabled={schoolYears.length === 0}
              onChange={(event) => handleSchoolYearChange(event.target.value)}
            >
              {schoolYears.length === 0 ? (
                <option value="">{t("state.loading")}</option>
              ) : null}
              {schoolYears.map((schoolYear) => (
                <option key={schoolYear.id} value={schoolYear.id}>
                  {schoolYear.nameYear}
                  {schoolYear.isCurrentYear ? ` ${t("filters.currentYear")}` : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5 text-xs font-medium text-muted-foreground" htmlFor="payroll-month">
            <span>{t("filters.month")}</span>
            <select
              id="payroll-month"
              className="flex h-8 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-normal text-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
              value={month}
              onChange={(event) => handleMonthChange(Number(event.target.value))}
            >
              {months.map((monthName, index) => (
                <option key={monthName} value={index + 1}>
                  {monthName}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-1">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
              onClick={() => void load()}
              disabled={loading}
            >
              <IconRefresh size={16} />
              {t("actions.refresh")}
            </Button>
            {isManager ? (
              <>
                <Button
                  size="sm"
                  className="flex-1 sm:flex-none"
                  onClick={() => void recalculate()}
                  disabled={working}
                >
                  <IconRefresh size={16} />
                  {t("actions.recalculateAll")}
                </Button>
                {canValidate ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 sm:flex-none"
                    onClick={() => requestBulkValidate()}
                    disabled={working || draftRows.length === 0}
                  >
                    <IconCheck size={16} />
                    {t("actions.validateAll")}
                  </Button>
                ) : null}
                {canPay ? (
                  <Button
                    size="sm"
                    className="flex-1 sm:flex-none"
                    onClick={() => requestBulkPay()}
                    disabled={working || validatedRows.length === 0}
                  >
                    <IconCash size={16} />
                    {t("actions.payAll")}
                  </Button>
                ) : null}
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 sm:flex-none text-destructive hover:text-destructive"
                  onClick={() => requestDeletePayslips()}
                  disabled={working || deletableRows.length === 0}
                >
                  <IconTrash size={16} />
                  {t("actions.deleteDraftAndValidated")}
                </Button>
              </>
            ) : null}
            {isManager ? (
              <>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
              onClick={() => void exportRegister("pdf")}
              disabled={loading || exporting !== null || rows.length === 0}
            >
              <IconFileTypePdf size={16} />
              {exporting === "pdf" ? t("actions.exporting") : t("actions.pdf")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
              onClick={() => void exportRegister("excel")}
              disabled={loading || exporting !== null || rows.length === 0}
            >
              <IconFileSpreadsheet size={16} />
              {exporting === "excel" ? t("actions.exporting") : t("actions.excel")}
            </Button>
              </>
            ) : null}
          </div>
        </div>
        {isManager && selectedIds.size > 0 ? (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2">
            <span className="text-xs text-muted-foreground">
              {t("selection.selected", { count: selectedIds.size })}
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={working || selectedRows.length === 0}
              onClick={() =>
                void recalculate(selectedRows.map((row) => row.branchMemberId))
              }
            >
              <IconCalculator size={15} />
              {t("actions.recalculateSelection")}
            </Button>
            {canValidate ? (
              <Button
                size="sm"
                variant="outline"
                disabled={working || selectedDrafts.length === 0}
                onClick={() =>
                  requestBulkValidate(selectedDrafts.map((row) => row.id))
                }
              >
                <IconCheck size={15} />
                {t("actions.validateSelection")}
              </Button>
            ) : null}
            {canPay ? (
              <Button
                size="sm"
                disabled={working || selectedValidated.length === 0}
                onClick={() =>
                  requestBulkPay(selectedValidated.map((row) => row.id))
                }
              >
                <IconCash size={15} />
                {t("actions.paySelection")}
              </Button>
            ) : null}
            <Button
              size="sm"
              variant="outline"
              className="text-destructive hover:text-destructive"
              disabled={working || selectedDeletable.length === 0}
              onClick={() =>
                requestDeletePayslips(selectedDeletable.map((row) => row.id))
              }
            >
              <IconTrash size={15} />
              {t("actions.deleteSelection")}
            </Button>
          </div>
        ) : null}
          </>
        ) : null}
      </CardHeader>
      {tab === "brouillon" ? (
      <CardContent className="space-y-4">
        {cash && isManager ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryTile
              label={t("summary.income")}
              value={formatAmount(cash.incomeTotal, cash.currency, localeTag)}
              tone="sky"
            />
            <SummaryTile
              label={t("summary.expenses")}
              value={formatAmount(cash.expenseTotal, cash.currency, localeTag)}
              tone="rose"
            />
            <SummaryTile
              label={t("summary.cashNet")}
              value={formatAmount(cash.cashNet, cash.currency, localeTag)}
              tone="emerald"
              hint={t("summary.cashNetHint")}
            />
            <SummaryTile
              label={t("summary.remainingAfterPayroll")}
              value={formatAmount(cash.remainingAfterPayroll, cash.currency, localeTag)}
              tone={cash.remainingAfterPayroll >= 0 ? "emerald" : "rose"}
              hint={t("summary.remainingHint", {
                amount: formatAmount(cash.payrollConsume, cash.currency, localeTag),
                count: cash.unpaidCount,
              })}
            />
          </div>
        ) : null}
        {loading ? (
          <p className="text-sm text-muted-foreground">{t("state.loading")}</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {isManager ? t("state.empty") : t("state.emptySelf")}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1280px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  {isManager ? (
                    <th className="h-10 px-3 align-middle font-medium text-foreground w-10">
                      <Checkbox
                        checked={allDeletableSelected}
                        disabled={deletableRows.length === 0 || working}
                        onCheckedChange={(value) =>
                          toggleAllDeletable(value === true)
                        }
                        aria-label={t("aria.selectAllDeletable")}
                      />
                    </th>
                  ) : null}
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.agent")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.cycleRole")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.branch")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.classes")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.contract")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.hours")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.gross")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.losses")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.lostMinutes")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.net")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.difference")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.payslip")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground whitespace-nowrap">{t("table.actions")}</th>
                </tr>
              </thead>
              <tbody>
                {groupedRows.map((group) => (
                  <Fragment key={group.cycleGroup}>
                    <tr className="border-y bg-muted/60">
                      <td
                        colSpan={isManager ? 14 : 13}
                        className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-foreground"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              "font-semibold",
                              CYCLE_BADGE[group.cycleGroup] ?? CYCLE_BADGE.AUTRE,
                            )}
                          >
                            {group.label}
                          </Badge>
                          <span className="text-muted-foreground normal-case tracking-normal">
                            {group.rows.length} agent
                            {group.rows.length > 1 ? "s" : ""}
                            {" · "}
                            pertes{" "}
                            {formatAmount(
                              group.rows.reduce((sum, row) => sum + row.deductions, 0),
                              listCurrency,
                              localeTag,
                            )}
                            {" · "}
                            net{" "}
                            {formatAmount(
                              group.rows.reduce((sum, row) => sum + row.net, 0),
                              listCurrency,
                              localeTag,
                            )}
                          </span>
                        </span>
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.id}
                        className={cn(
                          "border-b last:border-0",
                          !isManager && "cursor-pointer hover:bg-muted/40",
                        )}
                        onClick={
                          isManager
                            ? undefined
                            : () =>
                                router.push(
                                  `/admin/organizations/${params.organizationId}/branches/${params.branchId}/paie-enseignants/${row.id}`,
                                )
                        }
                      >
                        {isManager ? (
                          <td className="px-3 py-2.5">
                            <Checkbox
                              checked={selectedIds.has(row.id)}
                              disabled={working || row.status === "PAID"}
                              onCheckedChange={(value) =>
                                toggleRow(row.id, value === true)
                              }
                              aria-label={`Sélectionner ${row.teacherName || "agent"}`}
                            />
                          </td>
                        ) : null}
                        <td className="px-3 py-2.5 font-medium">{row.teacherName || "Enseignant"}</td>
                        <td className="px-3 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {(row.cycles.length > 0
                              ? row.cycles
                              : [row.cycleGroup || "AUTRE"]
                            ).map((cycle) => (
                              <Badge
                                key={cycle}
                                variant="outline"
                                className={cn(
                                  "px-1.5 py-0 text-[10px] font-medium",
                                  CYCLE_BADGE[cycle] ?? CYCLE_BADGE.AUTRE,
                                )}
                              >
                                {cycleLabels[cycle] ?? cycle}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-muted-foreground">
                          {row.branchName || "—"}
                        </td>
                        <td className="px-3 py-2.5">
                          {row.classes.length === 0 ? (
                            <span className="text-muted-foreground">—</span>
                          ) : (
                            <div
                              className="flex max-w-[16rem] flex-wrap gap-1"
                              title={row.classes.join(" · ")}
                            >
                              {(row.classes.length > 4
                                ? row.classes.slice(0, 3)
                                : row.classes
                              ).map((className) => (
                                <Badge
                                  key={className}
                                  variant="secondary"
                                  className="px-1.5 py-0 text-[10px] font-medium"
                                >
                                  {className}
                                </Badge>
                              ))}
                              {row.classes.length > 4 ? (
                                <Badge
                                  variant="outline"
                                  className="px-1.5 py-0 text-[10px] font-medium"
                                >
                                  +{row.classes.length - 3}
                                </Badge>
                              ) : null}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2.5">
                          {row.contractLabel}
                        </td>
                        <td className="px-3 py-2.5 tabular-nums">
                          {formatPayrollHoursValue(row.hours, locale)}
                        </td>
                        <td className="px-3 py-2.5">{formatAmount(row.gross, row.currency, localeTag)}</td>
                        <td className="px-3 py-2.5 font-medium text-destructive">
                          {formatAmount(row.deductions, row.currency, localeTag)}
                        </td>
                        <td className="px-3 py-2.5 text-destructive/80">
                          {row.lostMinutes > 0
                            ? `${row.lostMinutes.toFixed(row.lostMinutes % 1 === 0 ? 0 : 1)} min`
                            : "—"}
                        </td>
                        <td className="px-3 py-2.5 font-semibold">
                          {formatAmount(row.net, row.currency, localeTag)}
                        </td>
                        <td className="px-3 py-2.5 text-warning-ink">
                          {formatAmount(row.difference, row.currency, localeTag)}
                        </td>
                        <td className="px-3 py-2.5">
                          <Badge variant="outline">{statusLabel(row.status, t)}</Badge>
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <div className="flex flex-nowrap items-center gap-1">
                          <Button
                            variant="outline"
                            size={isManager ? "icon" : "sm"}
                            className={isManager ? "size-8 shrink-0" : "shrink-0"}
                            onClick={() =>
                              router.push(
                                `/admin/organizations/${params.organizationId}/branches/${params.branchId}/paie-enseignants/${row.id}`,
                              )
                            }
                            title={t("table.detail")}
                            aria-label={`Voir le détail de ${row.teacherName || "agent"}`}
                          >
                            <IconFileInvoice size={15} />
                            {isManager ? null : t("table.detail")}
                          </Button>
                          {canValidate && row.status === "DRAFT" ? (
                            <Button
                              variant="outline"
                              size="icon"
                              className="size-8 shrink-0"
                              disabled={working}
                              onClick={() =>
                                void mutate(
                                  validateTeacherPayslipAction,
                                  "Bulletin validé",
                                  row.id,
                                )
                              }
                              title="Valider"
                              aria-label={`Valider le bulletin de ${row.teacherName || "agent"}`}
                            >
                              <IconCheck size={15} />
                            </Button>
                          ) : null}
                          {canPay && row.status === "VALIDATED" ? (
                            <Button
                              size="icon"
                              className="size-8 shrink-0"
                              disabled={working}
                              onClick={() =>
                                void mutate(
                                  payTeacherPayslipAction,
                                  "Bulletin payé · dépense enregistrée",
                                  row.id,
                                )
                              }
                              title="Payer"
                              aria-label={`Marquer payé le bulletin de ${row.teacherName || "agent"}`}
                            >
                              <IconCash size={15} />
                            </Button>
                          ) : null}
                          {isManager && row.status !== "PAID" ? (
                            <Button
                              variant="outline"
                              size="icon"
                              className="size-8 shrink-0"
                              disabled={working}
                              onClick={() => void recalculate([row.branchMemberId])}
                              title="Recalculer"
                              aria-label={`Recalculer le bulletin de ${row.teacherName || "agent"}`}
                            >
                              <IconCalculator size={15} />
                            </Button>
                          ) : null}
                          {isManager && isDeletable(row.status) ? (
                            <Button
                              variant="outline"
                              size="icon"
                              className="size-8 shrink-0 text-destructive hover:text-destructive"
                              disabled={working}
                              onClick={() => requestDeletePayslips([row.id])}
                              title="Supprimer"
                              aria-label={`Supprimer le bulletin de ${row.teacherName || "agent"}`}
                            >
                              <IconTrash size={15} />
                            </Button>
                          ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-border bg-muted/30 font-semibold">
                  <td
                    className="px-3 py-2.5"
                    colSpan={isManager ? 6 : 5}
                  >
                    Totaux ({rows.length})
                  </td>
                  <td className="px-3 py-2.5 tabular-nums">
                    {formatPayrollHoursValue(
                      totals.hours > 0 ? totals.hours : null,
                      locale,
                    )}
                  </td>
                  <td className="px-3 py-2.5">{formatAmount(totals.gross, listCurrency, localeTag)}</td>
                  <td className="px-3 py-2.5 text-destructive">
                    {formatAmount(totals.lost, listCurrency, localeTag)}
                  </td>
                  <td className="px-3 py-2.5 text-destructive/80">
                    {totals.lostMinutes > 0
                      ? `${totals.lostMinutes.toFixed(totals.lostMinutes % 1 === 0 ? 0 : 1)} min`
                      : "—"}
                  </td>
                  <td className="px-3 py-2.5">{formatAmount(totals.net, listCurrency, localeTag)}</td>
                  <td className="px-3 py-2.5 text-warning-ink">
                    {formatAmount(totals.difference, listCurrency, localeTag)}
                  </td>
                  <td className="px-3 py-2.5" colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </CardContent>
      ) : null}
      {tab === "bareme" && isManager && policy ? (
        <CardContent>
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="font-semibold">Barème de la branche</p>
              <p className="text-xs text-muted-foreground">
                Les montants utilisent la devise de base de l’organisation.
                Enseignants secondaire : brut = montant / séance × séances de l’horaire
                du mois. Changer de mois conserve le net du mois précédent et recalcule
                le nouveau.
              </p>
            </div>
            {isManager ? (
              <Button size="sm" variant="outline" onClick={() => void savePolicy()} disabled={working}>
                <IconSettings size={15} /> Enregistrer
              </Button>
            ) : null}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {([
              ["maternelleSessionMinutes", "Maternelle : durée (min)"],
              ["primarySessionMinutes", "Primaire : durée (min)"],
              ["secondarySessionMinutes", "Secondaire : durée (min)"],
              ["maternelleNonMatriculeMonthly", "Maternelle non matriculé : forfait"],
              ["maternelleMatriculeMonthly", "Maternelle matriculé : forfait"],
              ["primaryNonMatriculeMonthly", "Primaire non matriculé : forfait"],
              ["primaryMatriculeMonthly", "Primaire matriculé : forfait"],
              ["secondaryNonMatriculeSessionRate", "Secondaire : montant / séance (× séances horaire du mois)"],
              ["secondaryMatriculePrimePercent", "Matriculé : % du montant séance"],
              ["secondaryHourlyRate", "Secondaire : montant séance (repli)"],
              ["personnelDayMinutes", "Personnel : journée (min)"],
              ["lateGraceMinutes", "Franchise retard (min, autorisée mais signalée)"],
            ] as Array<[keyof Policy, string]>).map(([key, label]) => (
              <label key={key} className="space-y-1 text-xs text-muted-foreground">
                <span>{label}</span>
                <Input
                  type="number"
                  value={policy[key] as number}
                  disabled={!isManager || working}
                  onChange={(event) =>
                    setPolicy((current) =>
                      current ? { ...current, [key]: Number(event.target.value) } : current,
                    )
                  }
                />
              </label>
            ))}
          </div>
          <div className="mt-6 space-y-2">
            <p className="text-sm font-semibold">Personnel : salaire brut et prime par rôle</p>
            <p className="text-xs text-muted-foreground">
              Le montant de la fiche personnel remplace le brut du rôle s’il est renseigné.
              Retard et absence non justifiés retranchent au prorata de la journée.
            </p>
            <div className="overflow-x-auto border rounded-xl border-border bg-card shadow-card">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="border-b bg-muted/40 text-left text-muted-foreground">
                    <th className="h-10 px-3 align-middle font-medium text-foreground">Rôle</th>
                    <th className="h-10 px-3 align-middle font-medium text-foreground">Salaire brut</th>
                    <th className="h-10 px-3 align-middle font-medium text-foreground">Prime</th>
                  </tr>
                </thead>
                <tbody>
                  {policy.personnelScales.map((row, index) => (
                    <tr key={row.role} className="border-border border-b last:border-0 transition-colors hover:bg-muted/40">
                      <td className="px-3 py-2.5">{orgRoleLabel(row.role)}</td>
                      <td className="px-3 py-2.5">
                        <Input
                          type="number"
                          value={row.gross}
                          disabled={!isManager || working}
                          onChange={(event) => {
                            const gross = Number(event.target.value);
                            setPolicy((current) => {
                              if (!current) return current;
                              const personnelScales = current.personnelScales.map((item, i) =>
                                i === index ? { ...item, gross } : item,
                              );
                              return { ...current, personnelScales };
                            });
                          }}
                        />
                      </td>
                      <td className="px-3 py-2.5">
                        <Input
                          type="number"
                          value={row.prime}
                          disabled={!isManager || working}
                          onChange={(event) => {
                            const prime = Number(event.target.value);
                            setPolicy((current) => {
                              if (!current) return current;
                              const personnelScales = current.personnelScales.map((item, i) =>
                                i === index ? { ...item, prime } : item,
                              );
                              return { ...current, personnelScales };
                            });
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      ) : null}
      {tab === "seances" && isManager ? (
        <CardContent>
          <SessionPaymentClient />
        </CardContent>
      ) : null}
      {tab === "credit" && isManager ? (
        <CardContent>
          <SalaryCreditsClient embedded />
        </CardContent>
      ) : null}
      {tab === "logs" && isManager ? (
        <CardContent>
          <PayrollNotificationLogs />
        </CardContent>
      ) : null}

      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-relaxed text-foreground">
              Voulez-vous vraiment supprimer{" "}
              {pendingDeleteTarget?.scopeLabel ?? "les bulletins"} ? Les
              bulletins payés sont conservés. Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={working}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              disabled={working}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={(e) => {
                e.preventDefault();
                void executePendingDelete();
              }}
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={bulkConfirmOpen}
        onOpenChange={(open) => {
          setBulkConfirmOpen(open);
          if (!open) setPendingBulk(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {pendingBulk?.kind === "pay"
                ? "Confirmer le paiement"
                : "Confirmer la validation"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-relaxed text-foreground">
              {pendingBulk?.kind === "pay" ? (
                <>
                  Payer {pendingBulk.count} bulletin
                  {pendingBulk.count > 1 ? "s" : ""} et enregistrer{" "}
                  {pendingBulk.count > 1 ? "les dépenses" : "la dépense"} «
                  Paiement salaire » pour un total de{" "}
                  {formatAmount(pendingBulk.netTotal, listCurrency, localeTag)} ? Cette
                  action est irréversible.
                </>
              ) : (
                <>
                  Valider {pendingBulk?.count ?? 0} bulletin
                  {(pendingBulk?.count ?? 0) > 1 ? "s" : ""} brouillon
                  {(pendingBulk?.count ?? 0) > 1 ? "s" : ""} ?
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={working}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              disabled={working}
              onClick={(e) => {
                e.preventDefault();
                void executePendingBulk();
              }}
            >
              {pendingBulk?.kind === "pay" ? "Payer" : "Valider"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

function SummaryTile({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: string;
  tone: "sky" | "rose" | "emerald";
  hint?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-3.5 shadow-sm",
        tone === "sky" &&
          "border-info/18 bg-info/6",
        tone === "rose" &&
          "border-rose-200/80 bg-rose-50/80 dark:border-rose-900 dark:bg-rose-950/30",
        tone === "emerald" &&
          "border-success/18 bg-success/6",
      )}
    >
      <p
        className={cn(
          "text-xs font-medium uppercase tracking-wide",
          tone === "sky" && "text-info-ink",
          tone === "rose" && "text-rose-700 dark:text-rose-300",
          tone === "emerald" && "text-success-ink",
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-lg font-semibold tabular-nums",
          tone === "sky" && "text-info-ink",
          tone === "rose" && "text-rose-950 dark:text-rose-50",
          tone === "emerald" && "text-success-ink",
        )}
      >
        {value}
      </p>
      {hint ? (
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
