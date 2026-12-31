import nodemailer from "nodemailer";
import type { EnquiryRecord } from "@/lib/admin-store";

const SOURCE_LABELS: Record<EnquiryRecord["source"], string> = {
  quote: "Quote / Product Enquiry",
  contact: "Contact Form",
  "colour-matching": "Colour Matching Request",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

export async function sendEnquiryEmail(
  enquiry: EnquiryRecord
): Promise<{ sent: boolean; messageId?: string; reason?: string }> {
  if (!isSmtpConfigured()) {
    return { sent: false, reason: "SMTP is not configured." };
  }

  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    "thecolourgalaxy27@gmail.com";
  const fromEmail = process.env.SMTP_FROM?.trim() || toEmail;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const sourceLabel = SOURCE_LABELS[enquiry.source] || enquiry.source;
  const focusTopic =
    enquiry.product || enquiry.subject || enquiry.category || sourceLabel;
  const subject = `[${sourceLabel}] ${focusTopic} — ${enquiry.name}`;

  const rows: Array<[string, string]> = [
    ["Form Source", sourceLabel],
    ["Customer Name", enquiry.name],
    ["Mobile Number", enquiry.mobile],
    ["Email", enquiry.email],
    ["Company / Workshop", enquiry.company],
    ["City / Location", enquiry.city],
    ["Product Name", enquiry.product],
    ["Category", enquiry.category],
    ["Subject", enquiry.subject],
    ["Vehicle", enquiry.vehicle],
    ["Shade Code", enquiry.shadeCode],
    ["Quantity", enquiry.quantity],
    ["Bulk Order", enquiry.isBulk ? "Yes" : "No"],
    [
      "Submitted At",
      new Date(enquiry.createdAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    ],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const textLines = [
    `New enquiry received on The Colour Galaxy website`,
    ``,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    ...(enquiry.message ? ["", "Message / Requirement:", enquiry.message] : []),
  ];

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border:1px solid #e6e4df;background:#faf9f7;font-weight:700;color:#272935;width:180px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e6e4df;color:#0d0e14;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0d0e14;">
      <div style="background:#532c8c;color:#ffffff;padding:18px 22px;border-radius:12px 12px 0 0;">
        <h2 style="margin:0;font-size:18px;">New Customer Enquiry</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.9;">The Colour Galaxy · ${escapeHtml(sourceLabel)}</p>
      </div>
      <div style="border:1px solid #e6e4df;border-top:none;padding:20px;border-radius:0 0 12px 12px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${htmlRows}
        </table>
        ${
          enquiry.message
            ? `<div style="margin-top:16px;padding:14px;background:#faf9f7;border:1px solid #e6e4df;border-radius:8px;">
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#532c8c;margin-bottom:6px;">Message / Requirement</div>
                <div style="font-size:13px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</div>
              </div>`
            : ""
        }
        <p style="margin-top:16px;font-size:11px;color:#525563;">
          This enquiry has also been saved in the Admin Panel (/admin).
        </p>
      </div>
    </div>
  `;

  const replyTo =
    enquiry.email && enquiry.email.includes("@") ? enquiry.email : undefined;

  const info = await transporter.sendMail({
    from: `"The Colour Galaxy" <${fromEmail}>`,
    to: toEmail,
    replyTo,
    subject,
    text: textLines.join("\n"),
    html,
  });

  return { sent: true, messageId: info.messageId };
}
