import 'server-only';

import nodemailer, { type Transporter } from 'nodemailer';

/**
 * Outgoing email: website forms and blog admin links.
 *
 * Preferred: SMTP through the arkelonnexus.com mailboxes on Truehost (cPanel mail).
 *   SMTP_HOST   workplace.truehost.cloud
 *   SMTP_PORT   587 (STARTTLS) or 465 (SSL; the default)
 *   SMTP_USER   full mailbox address that sends the mail, e.g. info@arkelonnexus.com
 *   SMTP_PASS   that mailbox's password
 *   EMAIL_FROM  optional display sender; must use the SMTP_USER address or the
 *               server may reject or spam-flag the message.
 *
 * Fallback (used only when SMTP is not configured): Resend's HTTP API.
 *   RESEND_API_KEY
 */
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_RESEND_FROM = 'Arkelon Nexus <noreply@arkelonnexus.com>';
const TIMEOUT_MS = 10_000;

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Where replies go, e.g. the visitor who filled in a form. */
  replyTo?: string;
}

export type SendResult = { ok: true } | { ok: false; error: string };

function smtpSettings() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT) || 465;
  return { host: SMTP_HOST, port, user: SMTP_USER, pass: SMTP_PASS };
}

export function isEmailConfigured(): boolean {
  return Boolean(smtpSettings() || process.env.RESEND_API_KEY);
}

// One pooled transport per server instance.
let transport: Transporter | null = null;
function getTransport(settings: NonNullable<ReturnType<typeof smtpSettings>>): Transporter {
  transport ??= nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    // Introduce ourselves as the company domain, not the hosting machine's internal
    // hostname (e.g. on Vercel), which spam filters treat as suspicious.
    name: settings.user.split('@')[1] || 'arkelonnexus.com',
    secure: settings.port === 465,
    // On 587, never fall back to an unencrypted connection.
    requireTLS: settings.port !== 465,
    auth: { user: settings.user, pass: settings.pass },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS * 2,
  });
  return transport;
}

async function sendWithSmtp(
  settings: NonNullable<ReturnType<typeof smtpSettings>>,
  message: EmailMessage,
): Promise<SendResult> {
  try {
    await getTransport(settings).sendMail({
      from: process.env.EMAIL_FROM || `Arkelon Nexus <${settings.user}>`,
      ...message,
    });
    return { ok: true };
  } catch (cause) {
    console.error(`[email] SMTP send of "${message.subject}" failed:`, cause);
    return { ok: false, error: 'The mail server could not send the message.' };
  }
}

async function sendWithResend(apiKey: string, message: EmailMessage): Promise<SendResult> {
  const { replyTo, ...rest } = message;
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || DEFAULT_RESEND_FROM,
        ...rest,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return { ok: true };

    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    const error = body?.message ?? `Resend responded with HTTP ${response.status}.`;
    console.error(`[email] Sending "${message.subject}" failed: ${error}`);
    return { ok: false, error };
  } catch (cause) {
    console.error(`[email] Sending "${message.subject}" failed:`, cause);
    return { ok: false, error: 'The email service could not be reached.' };
  }
}

export async function sendEmail(message: EmailMessage): Promise<SendResult> {
  const smtp = smtpSettings();
  if (smtp) return sendWithSmtp(smtp, message);

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) return sendWithResend(apiKey, message);

  return { ok: false, error: 'Email is not configured (set SMTP_HOST, SMTP_USER and SMTP_PASS).' };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** A plain, client-safe email with one call-to-action button. */
export function actionEmail({
  to,
  subject,
  intro,
  buttonLabel,
  url,
  footnote,
}: {
  to: string;
  subject: string;
  intro: string;
  buttonLabel: string;
  url: string;
  footnote: string;
}): EmailMessage {
  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px">
    <h1 style="margin:0 0 16px;font-size:20px;color:#0b2a4a">Arkelon Nexus blog admin</h1>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.5">${escapeHtml(intro)}</p>
    <p style="margin:0 0 24px"><a href="${escapeHtml(url)}" style="display:inline-block;background:#0b5cad;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;font-size:16px">${escapeHtml(buttonLabel)}</a></p>
    <p style="margin:0 0 8px;font-size:13px;color:#6b7280">Or paste this link into your browser:<br><span style="word-break:break-all">${escapeHtml(url)}</span></p>
    <p style="margin:16px 0 0;font-size:13px;color:#6b7280">${escapeHtml(footnote)}</p>
  </div>
</body></html>`;
  const text = `${intro}\n\n${buttonLabel}: ${url}\n\n${footnote}\n`;
  return { to, subject, html, text };
}

/** A form submission laid out as a simple table, for an internal inbox. */
export function submissionEmail({
  to,
  subject,
  heading,
  fields,
  message,
  replyTo,
}: {
  to: string;
  subject: string;
  heading: string;
  fields: readonly (readonly [label: string, value: string])[];
  message: string;
  replyTo: string;
}): EmailMessage {
  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`,
    )
    .join('');
  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px">
    <h1 style="margin:0 0 16px;font-size:20px;color:#0b2a4a">${escapeHtml(heading)}</h1>
    <table style="border-collapse:collapse;font-size:15px;margin:0 0 20px">${rows}</table>
    <p style="margin:0;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</p>
    <p style="margin:24px 0 0;font-size:13px;color:#6b7280">Sent from the arkelonnexus.com website. Reply to this email to answer the sender.</p>
  </div>
</body></html>`;
  const text = `${heading}\n\n${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${message}\n`;
  return { to, subject, html, text, replyTo };
}
