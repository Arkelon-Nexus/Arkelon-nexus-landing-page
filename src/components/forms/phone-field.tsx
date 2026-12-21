import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

import { DEFAULT_DIAL_ISO, dialCodes } from '@/constants/countries';

// Sorted by ISO code so typing a letter (e.g. "N" for NG) jumps through the list.
const options = [...dialCodes].sort((a, b) => a.iso.localeCompare(b.iso));

interface PhoneFieldProps {
  id: string;
  /** Classes for the number input and the code select (height, colours). */
  fieldClassName: string;
  placeholder?: string;
}

/**
 * Phone number with a country-code dropdown (default Nigeria, +234). Submits
 * `phoneCountry` (ISO code) and `phone`; the server joins them into one number.
 */
export function PhoneField({ id, fieldClassName, placeholder = 'Phone' }: PhoneFieldProps) {
  return (
    <div className="flex gap-2">
      <div className="relative shrink-0">
        <label htmlFor={`${id}-country`} className="sr-only">
          Country code
        </label>
        <select
          id={`${id}-country`}
          name="phoneCountry"
          defaultValue={DEFAULT_DIAL_ISO}
          className={clsx(fieldClassName, 'w-32 appearance-none pr-8')}
        >
          {options.map((country) => (
            <option key={country.iso} value={country.iso} title={country.name}>
              {country.iso} {country.dial}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-heading"
        />
      </div>
      <input
        id={id}
        name="phone"
        type="tel"
        autoComplete="tel-national"
        inputMode="tel"
        maxLength={20}
        placeholder={placeholder}
        className={clsx(fieldClassName, 'min-w-0 flex-1')}
      />
    </div>
  );
}
