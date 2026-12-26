'use client';

import { ChevronDown } from 'lucide-react';

import { FormStatus, HoneypotField } from '@/components/forms/form-status';
import { SubmitButton } from '@/components/forms/submit-button';
import { useFormSubmit } from '@/components/forms/use-form-submit';
import { countryNames, DEFAULT_COUNTRY } from '@/constants/countries';
import { services } from '@/content/services';
import { submitProjectEnquiryAction } from '@/lib/forms/actions';
import { projectSectors } from '@/lib/forms/enquiry-topics';

const labelClassName = 'mb-2 block text-title-small text-heading';
const fieldClassName =
  'h-12 w-full border border-border-field bg-surface-field px-3 text-body-large text-body placeholder:text-muted-subtle aria-[invalid=true]:border-danger';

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

      <div>
        <label htmlFor="project-title" className={labelClassName}>
          Project Title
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
          Service Required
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
          Industry/Sector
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
          Project Location
        </label>
        <input
          id="project-location"
          name="location"
          maxLength={200}
          placeholder="City/Site/Region"
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="project-start" className={labelClassName}>
          Expected Start or Deadline
        </label>
        <input id="project-start" name="startDate" type="date" className={fieldClassName} />
      </div>

      <div>
        <label htmlFor="project-email" className={labelClassName}>
          Email
        </label>
        <input
          id="project-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          className={fieldClassName}
          {...errorProps('email', errors.email)}
        />
        <FieldError id="project-email-error" message={errors.email} />
      </div>

      <div>
        <label htmlFor="project-country" className={labelClassName}>
          Country
        </label>
        <div className="relative">
          <select
            id="project-country"
            name="country"
            autoComplete="country-name"
            defaultValue={DEFAULT_COUNTRY}
            className={`${fieldClassName} appearance-none pr-10`}
          >
            {countryNames.map((country) => (
              <option key={country}>{country}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-heading"
          />
        </div>
      </div>

      <div>
        <label htmlFor="project-city" className={labelClassName}>
          City
        </label>
        <input
          id="project-city"
          name="city"
          autoComplete="address-level2"
          maxLength={200}
          placeholder="City"
          className={fieldClassName}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="project-scope" className={labelClassName}>
          Project Scope/brief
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
