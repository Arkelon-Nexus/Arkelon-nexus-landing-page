'use client';

import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { FormStatus, HoneypotField } from '@/components/forms/form-status';
import { PhoneField } from '@/components/forms/phone-field';
import { SubmitButton } from '@/components/forms/submit-button';
import { useFormSubmit } from '@/components/forms/use-form-submit';
import { countryNames, DEFAULT_COUNTRY } from '@/constants/countries';
import { submitInquiryAction } from '@/lib/forms/actions';
import { equipmentSupportOptions, purchaseTimelines } from '@/lib/forms/enquiry-topics';

export interface InquiryCategory {
  slug: string;
  title: string;
}

interface ProductInquiryFormProps {
  categories: readonly InquiryCategory[];
}

type CustomerType = 'individual' | 'company';

const labelClassName = 'mb-2 block text-title-small text-heading';
const fieldClassName =
  'h-12 w-full border border-border-field bg-surface-field px-3 text-body-large text-body placeholder:text-muted-subtle';
const choiceClassName = 'flex min-h-11 items-center gap-2 text-body-large text-muted';
const boxClassName = 'size-4 shrink-0 accent-primary';

/**
 * Product enquiry ("Talk To Sales"), sent through the site's mail server to the
 * sales inbox. `?category=<slug>` (from a product card) pre-ticks that category and
 * `?product=` names the product.
 */
export function ProductInquiryForm({ categories }: ProductInquiryFormProps) {
  const searchParams = useSearchParams();
  const preselected = searchParams.get('category');
  const productName = searchParams.get('product');

  const [customerType, setCustomerType] = useState<CustomerType | null>(null);
  const { state, isPending, onSubmit } = useFormSubmit(submitInquiryAction);
  const errors = state.fieldErrors ?? {};

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid max-w-3xl gap-6 sm:grid-cols-2 sm:gap-x-12"
    >
      <HoneypotField />
      {productName ? (
        <input type="hidden" name="product" value={productName.slice(0, 200)} />
      ) : null}
      <div>
        <label htmlFor="inquiry-first-name" className={labelClassName}>
          First Name
        </label>
        <input
          id="inquiry-first-name"
          name="firstName"
          aria-invalid={errors.firstName ? true : undefined}
          aria-describedby={errors.firstName ? 'inquiry-first-name-error' : undefined}
          autoComplete="given-name"
          required
          placeholder="First Name"
          className={fieldClassName}
        />
        {errors.firstName ? (
          <p id="inquiry-first-name-error" className="mt-1 text-body-small text-danger">
            {errors.firstName}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="inquiry-last-name" className={labelClassName}>
          Last Name
        </label>
        <input
          id="inquiry-last-name"
          name="lastName"
          aria-invalid={errors.lastName ? true : undefined}
          aria-describedby={errors.lastName ? 'inquiry-last-name-error' : undefined}
          autoComplete="family-name"
          required
          placeholder="Last Name"
          className={fieldClassName}
        />
        {errors.lastName ? (
          <p id="inquiry-last-name-error" className="mt-1 text-body-small text-danger">
            {errors.lastName}
          </p>
        ) : null}
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClassName}>Company or Individual</legend>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-2">
          {(['individual', 'company'] as const).map((type) => (
            <label key={type} className={choiceClassName}>
              <input
                type="radio"
                name="customerType"
                value={type}
                checked={customerType === type}
                onChange={() => setCustomerType(type)}
                className={boxClassName}
              />
              {type === 'individual' ? 'Individual' : 'Company'}
            </label>
          ))}
          <label htmlFor="inquiry-company" className="sr-only">
            Company name
          </label>
          <input
            id="inquiry-company"
            name="company"
            autoComplete="organization"
            disabled={customerType !== 'company'}
            placeholder={customerType === 'company' ? 'Company name' : ''}
            className="min-w-48 flex-1 border-b border-border-strong bg-transparent py-2 text-body-large text-body disabled:opacity-50"
          />
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-email" className={labelClassName}>
          Email
        </label>
        <input
          id="inquiry-email"
          name="email"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          className={fieldClassName}
        />
        {errors.email ? (
          <p id="inquiry-email-error" className="mt-1 text-body-small text-danger">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="inquiry-phone" className={labelClassName}>
          Phone
        </label>
        <PhoneField id="inquiry-phone" fieldClassName={fieldClassName} />
      </div>

      <div>
        <label htmlFor="inquiry-country" className={labelClassName}>
          Country
        </label>
        <div className="relative">
          <select
            id="inquiry-country"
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
        <label htmlFor="inquiry-city" className={labelClassName}>
          City
        </label>
        <input
          id="inquiry-city"
          name="city"
          autoComplete="address-level2"
          placeholder="City"
          className={fieldClassName}
        />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClassName}>Products</legend>
        {productName ? (
          <p className="mb-2 text-body-medium text-body">
            Asking about: <strong>{productName}</strong>
          </p>
        ) : null}
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <label key={category.slug} className={choiceClassName}>
              <input
                type="checkbox"
                name="products"
                value={category.slug}
                defaultChecked={category.slug === preselected}
                className={boxClassName}
              />
              {category.title}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-quantity" className={labelClassName}>
          Required Quantity
        </label>
        <input
          id="inquiry-quantity"
          name="quantity"
          type="number"
          inputMode="numeric"
          min={1}
          max={100000}
          step={1}
          placeholder="e.g. 2"
          aria-invalid={errors.quantity ? true : undefined}
          aria-describedby={errors.quantity ? 'inquiry-quantity-error' : undefined}
          className={fieldClassName}
        />
        {errors.quantity ? (
          <p id="inquiry-quantity-error" className="mt-1 text-body-small text-danger">
            {errors.quantity}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="inquiry-timeline" className={labelClassName}>
          Preferred Purchase Timeline
        </label>
        <div className="relative">
          <select
            id="inquiry-timeline"
            name="purchaseTimeline"
            defaultValue=""
            className={`${fieldClassName} appearance-none pr-10`}
          >
            <option value="">Select timeline</option>
            {purchaseTimelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-heading"
          />
        </div>
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClassName}>Do you need training or a demonstration?</legend>
        <div className="flex flex-wrap gap-x-12 gap-y-2">
          {equipmentSupportOptions.map((option) => (
            <label key={option.value} className={choiceClassName}>
              <input type="checkbox" name="support" value={option.value} className={boxClassName} />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="inquiry-comments" className={labelClassName}>
          Comments
        </label>
        <textarea
          id="inquiry-comments"
          name="comments"
          rows={9}
          placeholder="Comments"
          className={`${fieldClassName} h-auto resize-y py-3`}
        />
      </div>

      <div className="sm:col-span-2">
        <SubmitButton isPending={isPending} className="mt-4 rounded-card" />
        <FormStatus state={state} className="mt-4" />
      </div>
    </form>
  );
}
