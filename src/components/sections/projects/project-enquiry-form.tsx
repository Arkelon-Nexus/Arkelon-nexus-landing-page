'use client';

import { ChevronDown } from 'lucide-react';

import { FormStatus, HoneypotField } from '@/components/forms/form-status';
import { PhoneField } from '@/components/forms/phone-field';
import { SubmitButton } from '@/components/forms/submit-button';
import { useFormSubmit } from '@/components/forms/use-form-submit';
import { services } from '@/content/services';
import { submitProjectEnquiryAction } from '@/lib/forms/actions';
import { projectSectors } from '@/lib/forms/enquiry-topics';

const labelClassName = 'mb-2 block text-title-small text-heading';
const fieldClassName =
  'h-12 w-full border border-border-field bg-surface-field px-3 text-body-large text-body placeholder:text-muted-subtle aria-[invalid=true]:border-danger';

/** Label text with a required marker or an "(optional)" note. */
function LabelText({ text, required = false }: { text: string; required?: boolean }) {
  return (
    <>
      {text}
      {required ? (
        <span aria-hidden="true" className="text-danger">
          {' '}
          *
        </span>
      ) : (
        <span className="text-body-medium text-muted"> (optional)</span>
      )}
    </>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1 text-body-small text-danger">
      {message}
    </p>
  ) : null;
}

function errorProps(name: string, message?: string) {
  return {
    'aria-invalid': message ? true : undefined,
    'aria-describedby': message ? `project-${name}-error` : undefined,
  } as const;
}

interface ProjectEnquiryFormProps {
  /** Sector option to preselect (e.g. from an industry page link). */
  initialSector?: string;
}

/** Project Enquiry form; sent through the site's mail server to projects@. */
export function ProjectEnquiryForm({ initialSector = '' }: ProjectEnquiryFormProps) {
  const { state, isPending, onSubmit } = useFormSubmit(submitProjectEnquiryAction);
  const errors = state.fieldErrors ?? {};

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid max-w-3xl gap-6 sm:grid-cols-2 sm:gap-x-12"
    >
      <HoneypotField />

      <p className="text-body-medium text-muted sm:col-span-2">
        Fields marked <span className="text-danger">*</span> are required.
      </p>

      <div>
        <label htmlFor="project-name" className={labelClassName}>
          <LabelText text="Full Name" required />
        </label>
        <input
          id="project-name"
          name="name"
          autoComplete="name"
          required
          maxLength={200}
          placeholder="Full name"
          className={fieldClassName}
          {...errorProps('name', errors.name)}
        />
        <FieldError id="project-name-error" message={errors.name} />
      </div>

      <div>
        <label htmlFor="project-company" className={labelClassName}>
          Company or Organisation
          <span className="text-body-medium text-muted"> (where applicable)</span>
        </label>
        <input
          id="project-company"
          name="company"
          autoComplete="organization"
          maxLength={200}
          placeholder="Company or organisation"
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="project-email" className={labelClassName}>
          <LabelText text="Email Address" required />
        </label>
        <input
          id="project-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email address"
          className={fieldClassName}
          {...errorProps('email', errors.email)}
        />
        <FieldError id="project-email-error" message={errors.email} />
      </div>

      <div>
        <label htmlFor="project-phone" className={labelClassName}>
          <LabelText text="Telephone/WhatsApp" />
        </label>
        <PhoneField
          id="project-phone"
          fieldClassName={fieldClassName}
          placeholder="Telephone or WhatsApp"
        />
      </div>

      <div>
        <label htmlFor="project-title" className={labelClassName}>
          <LabelText text="Project Title" required />
        </label>
        <input
          id="project-title"
          name="title"
          required
          maxLength={200}
          placeholder="e.g. Topographic survey for proposed development"
          className={fieldClassName}
          {...errorProps('title', errors.title)}
        />
        <FieldError id="project-title-error" message={errors.title} />
      </div>

      <div>
        <label htmlFor="project-service" className={labelClassName}>
          <LabelText text="Service Required" required />
        </label>
        <div className="relative">
          <select
            id="project-service"
            name="service"
            required
            defaultValue=""
            className={`${fieldClassName} appearance-none pr-10 invalid:text-muted-subtle`}
            {...errorProps('service', errors.service)}
          >
            <option value="" disabled>
              Service Required
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-heading"
          />
        </div>
        <FieldError id="project-service-error" message={errors.service} />
      </div>

      <div>
        <label htmlFor="project-sector" className={labelClassName}>
          <LabelText text="Industry" />
        </label>
        <div className="relative">
          <select
            id="project-sector"
            name="sector"
            defaultValue={initialSector}
            className={`${fieldClassName} appearance-none pr-10`}
          >
            <option value="">Select sector</option>
            {projectSectors.map((sector) => (
              <option key={sector}>{sector}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-heading"
          />
        </div>
      </div>

      <div>
        <label htmlFor="project-location" className={labelClassName}>
          <LabelText text="Project Location" required />
        </label>
        <input
          id="project-location"
          name="location"
          required
          maxLength={200}
          placeholder="Site, city or region"
          className={fieldClassName}
          {...errorProps('location', errors.location)}
        />
        <FieldError id="project-location-error" message={errors.location} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="project-timeline" className={labelClassName}>
          <LabelText text="Expected Timeline" />
        </label>
        <input
          id="project-timeline"
          name="timeline"
          maxLength={200}
          placeholder="e.g. Start in March 2027, complete within 6 weeks"
          className={fieldClassName}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="project-scope" className={labelClassName}>
          <LabelText text="Brief Scope of Work" required />
        </label>
        <textarea
          id="project-scope"
          name="scope"
          required
          rows={6}
          maxLength={5000}
          placeholder="Objectives, site conditions, deliverables and known constraints..."
          className={`${fieldClassName} h-auto resize-y py-3`}
          {...errorProps('scope', errors.scope)}
        />
        <FieldError id="project-scope-error" message={errors.scope} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-body-large text-muted">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-1.5 size-4 shrink-0 accent-primary"
            {...errorProps('consent', errors.consent)}
          />
          I agree to the processing of my information for this enquiry
        </label>
        <FieldError id="project-consent-error" message={errors.consent} />
      </div>

      <div className="sm:col-span-2">
        <SubmitButton isPending={isPending} className="mt-2 rounded-full px-8" />
        <FormStatus state={state} className="mt-4" />
      </div>
    </form>
  );
}
