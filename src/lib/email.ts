import 'server-only';

/**
 * Transactional email through Resend's HTTP API (no SDK needed).
 *
 *   RESEND_API_KEY  Required. Create one at resend.com → API Keys.
 *   EMAIL_FROM      Optional sender; defaults to DEFAULT_FROM. Its domain must be
 *                   verified in Resend before mail reaches anyone but the account owner.
 */
const DEFAULT_FROM = 'Arkelon Nexus <noreply@arkelonnexus.com>';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export type SendResult = { ok: true } | { ok: false; error: string };

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendEmail(message: EmailMessage): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: 'RESEND_API_KEY is not set.' };

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.EMAIL_FROM || DEFAULT_FROM, ...message }),
      signal: AbortSignal.timeout(10_000),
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

function escapeHtml(value: string): string {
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
