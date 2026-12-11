import {
  DEFAULT_APP_NAME,
  emailInfoCard,
  emailLayoutHtml,
  escapeHtml,
} from "@/lib/email/email-layout";
import { sendMail } from "@/lib/email/mailer";

/** Invitation nominative à un cours ou une réunion en ligne. */
export async function sendOnlineLiveInvitationEmail(input: {
  to: string;
  subject: string;
  title: string;
  intro: string;
  rows: Array<{ label: string; value: string }>;
  note: string;
  href: string;
  organizationId: string;
  branch: { name: string; tel: string | null; adresse: string | null };
}) {
  const text = [
    input.intro,
    "",
    ...input.rows.map((row) => `${row.label} : ${row.value}`),
    "",
    `Rejoindre : ${input.href}`,
    "",
    input.note,
  ].join("\n");

  const html = emailLayoutHtml({
    appName: DEFAULT_APP_NAME,
    title: input.title,
    intro: escapeHtml(input.intro),
    bodyHtml: `${emailInfoCard(
      input.rows.map((row) => ({
        label: row.label,
        valueHtml: escapeHtml(row.value).replace(/\n/g, "<br />"),
      })),
    )}<p style="margin:0;font-size:13px;line-height:1.6;color:#64748b;">${escapeHtml(input.note)}</p>`,
    cta: { href: input.href, label: "Rejoindre" },
    branchContact: {
      name: input.branch.name,
      phone: input.branch.tel ?? undefined,
      address: input.branch.adresse ?? undefined,
    },
  });

  await sendMail({
    to: input.to,
    subject: input.subject,
    text,
    html,
    organizationId: input.organizationId,
    notificationEvent: "liveCourse",
    // La messagerie école part à part, avec sa propre carte (cf. notify.ts).
    whatsappTo: null,
  });
}
