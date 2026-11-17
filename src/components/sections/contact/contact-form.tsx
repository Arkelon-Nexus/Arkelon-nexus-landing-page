'use client';

import { type FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { contactDetails } from '@/config/contact';
import { buildMailtoHref, type ContactMessage, formatContactMessage } from '@/utils/mailto';

interface FieldDefinition {
  name: keyof ContactMessage;
  label: string;
  type: 'text' | 'email' | 'tel';
  autoComplete: string;
  required: boolean;
}

const inputFields: readonly FieldDefinition[] = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', required: false },
];

const fieldClassName =
  'w-full border border-border-field bg-surface-field px-3 text-body-large text-body placeholder:text-muted-subtle';

function readField(formData: FormData, name: keyof ContactMessage): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Contact form that hands the message to the visitor's email client via `mailto:`.
 * There is no server submission; swap `handleSubmit` for a server action when a
 * mail provider is chosen. Labels are visually hidden to match the placeholder-only
 * design while staying accessible.
 */
export function ContactForm() {
  const [hasOpenedMailClient, setHasOpenedMailClient] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const message: ContactMessage = {
      name: readField(formData, 'name'),
      email: readField(formData, 'email'),
      phone: readField(formData, 'phone'),
      subject: readField(formData, 'subject'),
      message: readField(formData, 'message'),
    };

    window.location.href = buildMailtoHref({
      to: contactDetails.email,
      subject: message.subject || `Website enquiry from ${message.name}`,
      body: formatContactMessage(message),
    });
    setHasOpenedMailClient(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {inputFields.map((field) => (
        <div key={field.name}>
          <label htmlFor={`contact-${field.name}`} className="sr-only">
            {field.label}
            {field.required ? ' (required)' : null}
          </label>
          <input
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            required={field.required}
            placeholder={field.label}
            className={`${fieldClassName} h-14`}
          />
        </div>
      ))}

      <div>
        <label htmlFor="contact-message" className="sr-only">
          Message (required)
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={10}
          placeholder="Message"
          className={`${fieldClassName} resize-y py-3`}
        />
      </div>

      <Button type="submit" variant="accent" size="lg" className="mt-8 self-start">
        Contact Us
      </Button>

      <p aria-live="polite" className="text-body-medium text-muted">
        {hasOpenedMailClient
          ? `Your email app should now open with your message. If it didn't, email us at ${contactDetails.email}.`
          : null}
      </p>
    </form>
  );
}
