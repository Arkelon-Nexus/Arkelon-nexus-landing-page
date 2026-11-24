'use client';

import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { type FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { contactDetails } from '@/config/contact';
import { countryNames, DEFAULT_COUNTRY } from '@/constants/countries';
import { buildMailtoHref } from '@/utils/mailto';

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

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Product inquiry ("Talk To Sales"). Like the contact form it hands the message to
 * the visitor's email app, addressed to the sales inbox. `?category=<slug>` (from a
 * product card) pre-ticks that category and `?product=` names the product.
 */
export function ProductInquiryForm({ categories }: ProductInquiryFormProps) {
  const searchParams = useSearchParams();
  const preselected = searchParams.get('category');
  const productName = searchParams.get('product');

  const [customerType, setCustomerType] = useState<CustomerType | null>(null);
  const [hasOpenedMailClient, setHasOpenedMailClient] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = `${text(formData, 'firstName')} ${text(formData, 'lastName')}`.trim();
    const company = text(formData, 'company');
    const selected = categories
      .filter((category) => formData.getAll('products').includes(category.slug))
      .map((category) => category.title);

    const lines = [
      `Name: ${name}`,
      customerType === 'company' ? `Company: ${company || '(not given)'}` : 'Customer: Individual',
      `Email: ${text(formData, 'email')}`,
      text(formData, 'phone') ? `Phone: ${text(formData, 'phone')}` : null,
      `Location: ${[text(formData, 'city'), text(formData, 'country')].filter(Boolean).join(', ')}`,
      productName ? `Product: ${productName}` : null,
      selected.length > 0 ? `Product categories: ${selected.join(', ')}` : null,
    ].filter((line): line is string => line !== null);

    window.location.href = buildMailtoHref({
      to: contactDetails.salesEmail,
      subject: `Product inquiry${productName ? `: ${productName}` : ''} from ${name}`,
      body: `${text(formData, 'comments')}\n\n---\n${lines.join('\n')}`,
    });
    setHasOpenedMailClient(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-3xl gap-6 sm:grid-cols-2 sm:gap-x-12">
      <div>
        <label htmlFor="inquiry-first-name" className={labelClassName}>
          First Name
        </label>
        <input
          id="inquiry-first-name"
          name="firstName"
          autoComplete="given-name"
          required
          placeholder="First Name"
          className={fieldClassName}
        />
      </div>
      <div>
        <label htmlFor="inquiry-last-name" className={labelClassName}>
          Last Name
        </label>
        <input
          id="inquiry-last-name"
          name="lastName"
          autoComplete="family-name"
          required
          placeholder="Last Name"
          className={fieldClassName}
        />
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
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          className={fieldClassName}
        />
      </div>
      <div>
        <label htmlFor="inquiry-phone" className={labelClassName}>
          Phone
        </label>
        <input
          id="inquiry-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Phone"
          className={fieldClassName}
        />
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
        <Button type="submit" variant="accent" size="lg" className="mt-4 rounded-card">
          Submit
        </Button>
        <p aria-live="polite" className="mt-4 text-body-medium text-muted">
          {hasOpenedMailClient
            ? `Your email app should now open with your inquiry. If it didn't, email us at ${contactDetails.salesEmail}.`
            : null}
        </p>
      </div>
    </form>
  );
}
