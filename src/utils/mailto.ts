export interface MailtoOptions {
  to: string;
  subject?: string;
  body?: string;
}

/**
 * Builds a `mailto:` URL. Uses encodeURIComponent (not URLSearchParams) because
 * mail clients expect `%20` for spaces, not `+`.
 */
export function buildMailtoHref({ to, subject, body }: MailtoOptions): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : null,
    body ? `body=${encodeURIComponent(body)}` : null,
  ].filter((param): param is string => param !== null);

  return `mailto:${to}${params.length > 0 ? `?${params.join('&')}` : ''}`;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/** Formats a contact-form submission as a plain-text email body. */
export function formatContactMessage({ name, email, phone, message }: ContactMessage): string {
  const details = [`Name: ${name}`, `Email: ${email}`, phone ? `Phone: ${phone}` : null].filter(
    (line): line is string => line !== null,
  );

  return `${message}\n\n---\n${details.join('\n')}`;
}
