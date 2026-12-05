"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { IconRefresh } from "@tabler/icons-react";

import { Button } from "@/components/custom/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SearchableSelect } from "@/components/ui/searchable-select";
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
import { formatPayrollAmount } from "@/lib/reports/format-amount";
import {
  calculateSessionLateDeduction,
  DEFAULT_SESSION_LATE_GRACE_MINUTES,
  sessionAmountFromHourlyRate,
} from "@/lib/payroll/session-late-deduction";
import { CurrencyCode } from "@/prisma/generated/prisma/enums";
import {
  createSessionPaymentAction,
  listPayrollAgentsForSessionPayAction,
  listSessionPaymentsAction,
  voidSessionPaymentAction,
} from "../session-payment.action";

type AgentOption = {
  branchMemberId: string;
  teacherId: string | null;
  personnelId: string | null;
  name: string;
  orgRole: string | null;
};

type PaymentRow = {
  id: string;
  branchMemberId: string;
  agentName: string;
  payType: "SESSION" | "HOURLY";
  sessionDate: string;
  scheduledStart: string;
  actualArrival: string;
  durationMinutes: number;
  graceMinutes: number;
  initialAmount: number;
  rawLateMinutes: number;
  deductibleMinutes: number;
  ratePerMinute: number;
  deductionAmount: number;
  netAmount: number;
  currency: string;
  status: "CONFIRMED" | "VOIDED";
  validatedAt: string;
  validatedByName: string;
  voidedAt: string | null;
  voidReason: string | null;
  replacesId: string | null;
};

function toDateInputValue(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Kinshasa",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function toTimeInputValue(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Kinshasa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function combineLocalDateTime(date: string, time: string): Date {
  return new Date(`${date}T${time}:00`);
}

function formatClock(iso: string, localeTag: string) {
  try {
    return new Date(iso).toLocaleTimeString(localeTag, {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function formatDate(iso: string, localeTag: string) {
  try {
    return new Date(iso).toLocaleDateString(localeTag, { dateStyle: "short" });
  } catch {
    return iso;
  }
}

export default function SessionPaymentClient() {
  const t = useTranslations("finance.payroll.sessionPay");
  const locale = useLocale();
  const localeTag =
    locale === "fr" ? "fr-FR" : locale === "pt" ? "pt-PT" : "en-US";

  const [agents, setAgents] = useState<AgentOption[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>(CurrencyCode.CDF);
  const [graceMinutes, setGraceMinutes] = useState(
    DEFAULT_SESSION_LATE_GRACE_MINUTES,
  );
  const [rows, setRows] = useState<PaymentRow[]>([]);
  const [includeVoided, setIncludeVoided] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [branchMemberId, setBranchMemberId] = useState("");
  const [payType, setPayType] = useState<"SESSION" | "HOURLY">("SESSION");
  const [amount, setAmount] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("30");
  const [sessionDate, setSessionDate] = useState(toDateInputValue());
  const [scheduledTime, setScheduledTime] = useState("08:00");
  const [arrivalTime, setArrivalTime] = useState(toTimeInputValue());
  const [replacesId, setReplacesId] = useState<string | null>(null);

  const [voidTarget, setVoidTarget] = useState<PaymentRow | null>(null);
  const [voidReason, setVoidReason] = useState("");

  const loadMeta = useCallback(async () => {
    const [result, error] = await listPayrollAgentsForSessionPayAction();
    if (error) {
      toast.error(error.message);
      return;
    }
    if (result) {
      setAgents(result.agents);
      setCurrency(result.currency);
      setGraceMinutes(result.graceMinutes);
    }
  }, []);

  const loadRows = useCallback(async () => {
    setLoading(true);
    const [result, error] = await listSessionPaymentsAction({
      includeVoided,
      limit: 80,
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setRows((result as PaymentRow[]) ?? []);
  }, [includeVoided]);

  useEffect(() => {
    void loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    void loadRows();
  }, [loadRows]);

  const preview = useMemo(() => {
    const duration = Number(durationMinutes) || 0;
    const rawAmount = Number(amount) || 0;
    if (!sessionDate || !scheduledTime || !arrivalTime || duration <= 0) {
      return null;
    }
    const initial =
      payType === "HOURLY"
        ? sessionAmountFromHourlyRate(rawAmount, duration, currency)
        : rawAmount;
    if (initial <= 0) return null;

    const scheduledStart = combineLocalDateTime(sessionDate, scheduledTime);
    const actualArrival = combineLocalDateTime(sessionDate, arrivalTime);
    if (
      Number.isNaN(scheduledStart.getTime()) ||
      Number.isNaN(actualArrival.getTime())
    ) {
      return null;
    }

    return calculateSessionLateDeduction({
      grossAmount: initial,
      durationMinutes: duration,
      scheduledStart,
      actualArrival,
      graceMinutes,
      currency,
    });
  }, [
    amount,
    arrivalTime,
    currency,
    durationMinutes,
    graceMinutes,
    payType,
    scheduledTime,
    sessionDate,
  ]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!branchMemberId) {
      toast.error(t("toast.pickAgent"));
      return;
    }
    if (!preview) {
      toast.error(t("toast.incomplete"));
      return;
    }
    setSaving(true);
    const [, error] = await createSessionPaymentAction({
      branchMemberId,
      payType,
      amount: Number(amount),
      durationMinutes: Number(durationMinutes),
      sessionDate,
      scheduledStart: combineLocalDateTime(
        sessionDate,
        scheduledTime,
      ).toISOString(),
      actualArrival: combineLocalDateTime(
        sessionDate,
        arrivalTime,
      ).toISOString(),
      expectedNet: preview.netPayable,
      expectedDeduction: preview.deduction,
      replacesId: replacesId ?? undefined,
    });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("toast.created"));
    setReplacesId(null);
    setAmount("");
    await loadRows();
  }

  async function confirmVoid() {
    if (!voidTarget || !voidReason.trim()) return;
    setSaving(true);
    const [, error] = await voidSessionPaymentAction({
      paymentId: voidTarget.id,
      voidReason: voidReason.trim(),
    });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("toast.voided"));
    const draft = voidTarget;
    setVoidTarget(null);
    setVoidReason("");
    setBranchMemberId(draft.branchMemberId);
    // Correction : repartir du montant séance déjà calculé (évite de retraiter un tarif horaire).
    setPayType("SESSION");
    setAmount(String(draft.initialAmount));
    setDurationMinutes(String(draft.durationMinutes));
    setSessionDate(draft.sessionDate.slice(0, 10));
    setScheduledTime(formatClock(draft.scheduledStart, "en-GB").slice(0, 5));
    setArrivalTime(formatClock(draft.actualArrival, "en-GB").slice(0, 5));
    setReplacesId(draft.id);
    await loadRows();
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t("formTitle")}</CardTitle>
          <p className="text-xs text-muted-foreground">{t("formHint")}</p>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            <label className="space-y-1.5 text-xs font-medium text-muted-foreground sm:col-span-2 lg:col-span-3">
              <span>{t("fields.agent")}</span>
              <SearchableSelect
                searchable
                options={agents.map((agent) => ({
                  value: agent.branchMemberId,
                  label: agent.name,
                  description: agent.orgRole ?? undefined,
                }))}
                value={branchMemberId}
                onValueChange={setBranchMemberId}
                placeholder={t("fields.agentPlaceholder")}
                searchPlaceholder={t("fields.agentSearch")}
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>{t("fields.payType")}</span>
              <select
                className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground"
                value={payType}
                onChange={(event) =>
                  setPayType(event.target.value as "SESSION" | "HOURLY")
                }
              >
                <option value="SESSION">{t("payTypes.SESSION")}</option>
                <option value="HOURLY">{t("payTypes.HOURLY")}</option>
              </select>
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>
                {payType === "HOURLY"
                  ? t("fields.hourlyRate")
                  : t("fields.initialAmount")}
              </span>
              <Input
                className="h-9"
                type="number"
                min={0}
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                required
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>{t("fields.duration")}</span>
              <Input
                className="h-9"
                type="number"
                min={1}
                value={durationMinutes}
                onChange={(event) => setDurationMinutes(event.target.value)}
                required
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>{t("fields.sessionDate")}</span>
              <Input
                className="h-9"
                type="date"
                value={sessionDate}
                onChange={(event) => setSessionDate(event.target.value)}
                required
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>{t("fields.scheduledStart")}</span>
              <Input
                className="h-9"
                type="time"
                value={scheduledTime}
                onChange={(event) => setScheduledTime(event.target.value)}
                required
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
              <span>{t("fields.actualArrival")}</span>
              <Input
                className="h-9"
                type="time"
                value={arrivalTime}
                onChange={(event) => setArrivalTime(event.target.value)}
                required
              />
            </label>

            {preview ? (
              <div className="rounded-lg border bg-muted/30 p-3 text-sm sm:col-span-2 lg:col-span-3">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.initial")}
                    </p>
                    <p className="font-medium">
                      {formatPayrollAmount(preview.initialAmount, currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.late")}
                    </p>
                    <p className="font-medium">
                      {preview.rawLateMinutes.toFixed(0)} min
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.grace")}
                    </p>
                    <p className="font-medium">{graceMinutes} min</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.deductible")}
                    </p>
                    <p className="font-medium">
                      {preview.deductibleMinutes.toFixed(0)} min
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.rate")}
                    </p>
                    <p className="font-medium">
                      {formatPayrollAmount(preview.ratePerMinute, currency)}
                      /min
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("preview.deduction")}
                    </p>
                    <p className="font-medium text-destructive">
                      {formatPayrollAmount(preview.deduction, currency)}
                    </p>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <p className="text-xs text-muted-foreground">
                      {t("preview.net")}
                    </p>
                    <p className="text-lg font-semibold text-primary">
                      {formatPayrollAmount(preview.netPayable, currency)}
                    </p>
                  </div>
                </div>
                {replacesId ? (
                  <p className="mt-2 text-xs text-warning-ink">
                    {t("preview.correction", { id: replacesId.slice(-6) })}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-3">
              <Button type="submit" size="sm" loading={saving} disabled={!preview}>
                {t("actions.confirm")}
              </Button>
              {replacesId ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setReplacesId(null)}
                >
                  {t("actions.cancelCorrection")}
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
          <div>
            <CardTitle className="text-base">{t("historyTitle")}</CardTitle>
            <p className="text-xs text-muted-foreground">{t("historyHint")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={includeVoided}
                onChange={(event) => setIncludeVoided(event.target.checked)}
              />
              {t("includeVoided")}
            </label>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void loadRows()}
            >
              <IconRefresh size={14} className="mr-1" />
              {t("actions.refresh")}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.date")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.agent")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.type")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.schedule")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.late")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.initial")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.deduction")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.net")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.status")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.validatedBy")}</th>
                  <th className="h-10 px-3 align-middle font-medium text-foreground">{t("table.actions")}</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="px-3 py-2.5 text-muted-foreground" colSpan={11}>
                      {t("loading")}
                    </td>
                  </tr>
                ) : rows.length === 0 ? (
                  <tr>
                    <td className="px-3 py-2.5 text-muted-foreground" colSpan={11}>
                      {t("empty")}
                    </td>
                  </tr>
                ) : (
                  rows.map((row) => (
                    <tr key={row.id} className="border-border border-b last:border-0 align-top transition-colors hover:bg-muted/40">
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {formatDate(row.sessionDate, localeTag)}
                      </td>
                      <td className="px-3 py-2.5">{row.agentName}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {t(`payTypes.${row.payType}`)}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-xs">
                        <div>
                          {formatClock(row.scheduledStart, localeTag)} →{" "}
                          {formatClock(row.actualArrival, localeTag)}
                        </div>
                        <div className="text-muted-foreground">
                          {row.durationMinutes} min
                        </div>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-xs">
                        <div>
                          {row.rawLateMinutes.toFixed(0)} min (
                          {t("table.deductibleShort")}{" "}
                          {row.deductibleMinutes.toFixed(0)})
                        </div>
                        <div className="text-muted-foreground">
                          {t("table.graceShort")} {row.graceMinutes}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {formatPayrollAmount(row.initialAmount, row.currency)}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {formatPayrollAmount(row.deductionAmount, row.currency)}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap font-medium">
                        {formatPayrollAmount(row.netAmount, row.currency)}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {row.status === "VOIDED" ? (
                          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            {t("status.VOIDED")}
                          </span>
                        ) : (
                          <span className="text-xs font-medium uppercase tracking-wide text-success-ink">
                            {t("status.CONFIRMED")}
                          </span>
                        )}
                        {row.voidReason ? (
                          <div className="max-w-[10rem] truncate text-[10px] text-muted-foreground">
                            {row.voidReason}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-3 py-2.5 text-xs">
                        <div>{row.validatedByName}</div>
                        <div className="text-muted-foreground">
                          {formatDate(row.validatedAt, localeTag)}
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        {row.status === "CONFIRMED" ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setVoidTarget(row);
                              setVoidReason("");
                            }}
                          >
                            {t("actions.void")}
                          </Button>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog
        open={Boolean(voidTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setVoidTarget(null);
            setVoidReason("");
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("voidDialog.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("voidDialog.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
            <span>{t("voidDialog.reason")}</span>
            <Input
              value={voidReason}
              onChange={(event) => setVoidReason(event.target.value)}
              placeholder={t("voidDialog.reasonPlaceholder")}
            />
          </label>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("actions.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              disabled={!voidReason.trim() || saving}
              onClick={(event) => {
                event.preventDefault();
                void confirmVoid();
              }}
            >
              {t("actions.confirmVoid")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
