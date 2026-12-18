'use client';

import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

import { FormStatus, HoneypotField } from '@/components/forms/form-status';
import { useFormSubmit } from '@/components/forms/use-form-submit';
import { Button } from '@/components/ui/button';
import { submitContactAction } from '@/lib/forms/actions';
import { enquiryTopics, isEnquiryTopic } from '@/lib/forms/enquiry-topics';

interface FieldDefinition {
  name: 'name' | 'email' | 'phone' | 'subject';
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
  'w-full border border-border-field bg-surface-field px-3 text-body-large text-body placeholder:text-muted-subtle aria-[invalid=true]:border-danger';

/**
 * Contact form. Sends through the site's mail server (see lib/email.ts) to the
 * inbox for the chosen topic: info@, projects@ or sales@. `?topic=<value>` preselects
 * a topic (used by the footer's Business Enquiries links). Labels are visually
 * hidden to match the placeholder-only design while staying accessible.
 */
export function ContactForm() {
  const { state, isPending, onSubmit } = useFormSubmit(submitContactAction);
  const errors = state.fieldErrors ?? {};
  // Footer links such as "Technical Support" open the form at /contact?topic=support.
  const requestedTopic = useSearchParams().get('topic');
  const initialTopic = isEnquiryTopic(requestedTopic) ? requestedTopic : enquiryTopics[0].value;

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4" noValidate>
      <HoneypotField />

      <div className="relative">
        <label htmlFor="contact-topic" className="sr-only">
          What is your enquiry about?
        </label>
        <select
          id="contact-topic"
          name="topic"
          key={initialTopic}
          defaultValue={initialTopic}
          className={`${fieldClassName} h-14 appearance-none pr-10`}
        >
          {enquiryTopics.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-heading"
        />
      </div>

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
            maxLength={200}
            placeholder={field.label}
            aria-invalid={errors[field.name] ? true : undefined}
            aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
            className={`${fieldClassName} h-14`}
          />
          {errors[field.name] ? (
            <p id={`contact-${field.name}-error`} className="mt-1 text-body-small text-danger">
              {errors[field.name]}
            </p>
          ) : null}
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
          maxLength={5000}
          placeholder="Message"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${fieldClassName} resize-y py-3`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1 text-body-small text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={isPending}
        className="mt-8 self-start"
      >
        {isPending ? 'Sending…' : 'Contact Us'}
      </Button>

      <FormStatus state={state} />
    </form>
  );
}
