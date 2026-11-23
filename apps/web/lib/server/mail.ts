import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "../site-config";

type Mail = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

// Sends via SMTP when configured; otherwise logs to the console (dev).
export async function sendMail(m: Mail): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const to = Array.isArray(m.to) ? m.to.join(", ") : m.to;
  if (!to) return false;
  if (!SMTP_HOST) {
    // eslint-disable-next-line no-console -- dev fallback when SMTP is not configured
    console.log(`[mail:dev] to=${to} subject="${m.subject}"\n${m.text}`);
    return false;
  }
  try {
    const port = Number(SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: `${siteConfig.name} <${SMTP_USER || siteConfig.email}>`,
      to,
      subject: m.subject,
      text: m.text,
      html: m.html,
      replyTo: m.replyTo,
    });
    return true;
  } catch (e) {
    console.error("mail failed", e);
    return false;
  }
}

export const notifyList = () =>
  (process.env.ENQUIRY_NOTIFY_EMAILS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
