"use client";

import Link from "next/link";
import {
  IconBook,
  IconBuildingStore,
  IconCheck,
  IconChevronRight,
  IconClipboardList,
  IconDeviceDesktop,
  IconUsers,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { BranchTypeHelpContent } from "@/lib/branch-type-help";

type BranchTypeHelpPanelProps = {
  content: BranchTypeHelpContent;
  branchBasePath: string;
};

export function BranchTypeHelpPanel({
  content,
  branchBasePath,
}: BranchTypeHelpPanelProps) {
  const manual = content.registrationManual;

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Badge variant="outline-primary" icon={<IconBook size={14} />}>
              {content.typeLabel}
            </Badge>
            <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
              {content.summary}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {content.sections.map((section) => (
          <Card key={section.title} className="rounded-2xl border p-5">
            <h3 className="font-semibold text-foreground">{section.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {content.quickLinks.length ? (
        <Card className="rounded-2xl border p-5">
          <h3 className="font-semibold text-foreground">Raccourcis utiles</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {content.quickLinks.map((link) => (
              <Link
                key={link.href}
                href={`${branchBasePath}${link.href.replace("/admin", "")}`}
                className="flex items-center justify-between rounded-xl border px-3 py-2 text-sm transition hover:bg-muted/50"
              >
                <span>{link.label}</span>
                <IconChevronRight size={16} className="text-muted-foreground" />
              </Link>
            ))}
          </div>
        </Card>
      ) : null}

      {manual ? (
        <section className="overflow-hidden rounded-2xl border bg-gradient-to-br from-info/8 via-card to-success/5 dark:via-card">
          <div className="border-b bg-card/70 px-5 py-5 backdrop-blur sm:px-6">
            <div className="flex flex-wrap items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-info text-white shadow-sm">
                <IconClipboardList size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <Badge variant="outline-primary" icon={<IconBook size={14} />}>
                  Guide pratique
                </Badge>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                  {manual.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {manual.intro}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {manual.modes.map((mode) => {
                const isOnline = mode.title.toLowerCase().includes("ligne");
                return (
                  <Card
                    key={mode.title}
                    className="rounded-2xl border bg-card/90 p-5 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={
                          isOnline
                            ? "flex size-10 shrink-0 items-center justify-center rounded-xl bg-info/14 text-info-ink"
                            : "flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/14 text-success-ink"
                        }
                      >
                        {isOnline ? (
                          <IconDeviceDesktop size={20} />
                        ) : (
                          <IconBuildingStore size={20} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-foreground">
                            {mode.title}
                          </h3>
                          <Badge variant="secondary">{mode.badge}</Badge>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {mode.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {mode.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2 text-sm text-foreground/90"
                            >
                              <IconCheck
                                size={16}
                                className="mt-0.5 shrink-0 text-success-ink"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="rounded-2xl border bg-card/90 p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <IconUsers size={18} className="text-info-ink" />
                <h3 className="font-semibold text-foreground">
                  {manual.counterTitle}
                </h3>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {manual.counterIntro}
              </p>

              <ol className="relative mt-6 space-y-4 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-border">
                {manual.steps.map((step) => (
                  <li key={step.step} className="relative pl-12">
                    <span className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border-2 border-info bg-card text-sm font-bold text-info-ink shadow-sm">
                      {step.step}
                    </span>
                    <div className="rounded-2xl border bg-muted/30 p-4 sm:p-5">
                      <h4 className="font-semibold text-foreground">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                      {step.tips?.length ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {step.tips.map((tip) => (
                            <span
                              key={tip}
                              className="rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground"
                            >
                              {tip}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>

              {manual.footnote ? (
                <div className="mt-6 rounded-2xl border border-warning/18 bg-warning/6 px-4 py-4 sm:px-5">
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {manual.footnote}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
