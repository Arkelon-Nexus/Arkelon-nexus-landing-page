/**
 * Minimal types for the parts of nodemailer we use (SMTP only). The official
 * @types/nodemailer package pulls in the AWS SDK for its SES transport, which this
 * project does not need.
 */
declare module 'nodemailer' {
  export interface SmtpOptions {
    /** Hostname announced to the server (EHLO); defaults to the machine's hostname. */
    name?: string;
    host: string;
    port: number;
    /** true for implicit TLS (port 465); false to upgrade with STARTTLS (587). */
    secure: boolean;
    /** Refuse to send unless the server upgrades to TLS (STARTTLS). */
    requireTLS?: boolean;
    auth: { user: string; pass: string };
    connectionTimeout?: number;
    greetingTimeout?: number;
    socketTimeout?: number;
  }

  export interface MailOptions {
    from: string;
    to: string;
    replyTo?: string;
    subject: string;
    text: string;
    html: string;
  }

  export interface Transporter {
    sendMail(options: MailOptions): Promise<{ messageId: string }>;
    verify(): Promise<true>;
  }

  export function createTransport(options: SmtpOptions): Transporter;

  const nodemailer: { createTransport: typeof createTransport };
  export default nodemailer;
}
