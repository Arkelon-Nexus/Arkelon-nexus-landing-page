'use server';

import { headers } from 'next/headers';

import { contactDetails } from '@/config/contact';
import { dialCodes } from '@/constants/countries';
import { productCategories } from '@/content/products';
import { services } from '@/content/services';
import { createThrottle } from '@/lib/auth/throttle';
import { sendEmail, submissionEmail } from '@/lib/email';
import type { FormState } from '@/types/forms';

import {
  equipmentSupportOptions,
  findEnquiryTopic,
  projectSectors,
  purchaseTimelines,
} from './enquiry-topics';

const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 5 submissions per visitor per 10 minutes, per server instance.
const submitThrottle = createThrottle(5, 10 * 60 * 1000);

function field(formData: FormData, name: string, max = MAX_FIELD): string {
  const value = formData.get(name);
  // Strip control characters (except newlines/tabs) so values cannot break headers.
  return typeof value === 'string'
    ? value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
        .trim()
        .slice(0, max)
    : '';
}

/** Single-line value: no newlines (used in the subject). */
function line(value: string): string {
  return value.replace(/\s+/g, ' ');
}

/** Joins the country-code dropdown and the number, e.g. "+234 8012345678". */
function phoneNumber(formData: FormData): string {
  const number = line(field(formData, 'phone', 30)).replace(/[^\d\s()+-]/g, '');
  if (!number) return '';
  if (number.startsWith('+')) return number;
  const iso = field(formData, 'phoneCountry', 2);
  const dial = dialCodes.find((country) => country.iso === iso)?.dial ?? '';
  // Drop the trunk "0" written in local format (0801… → +234 801…).
  return dial ? `${dial} ${number.replace(/^0+/, '')}` : number;
}

async function visitorKey(): Promise<string> {
  const list = await headers();
  return list.get('x-forwarded-for')?.split(',')[0]?.trim() || list.get('x-real-ip') || 'unknown';
}

const SENT_LATER: FormState = {
  status: 'error',
  message: 'Your message could not be sent right now. Please try again shortly.',
};

/**
 * Shared guards: a hidden "website" field that people never fill in (bots do) and a
 * per-visitor rate limit. Bots get a fake success so they learn nothing.
 */
async function guard(formData: FormData): Promise<FormState | null> {
  if (field(formData, 'website')) return { status: 'success', message: 'Thank you.' };
  const key = await visitorKey();
  if (submitThrottle.isLimited(key)) {
    return {
      status: 'error',
      message: 'Too many messages from this connection. Please wait a few minutes and try again.',
    };
  }
  submitThrottle.record(key);
  return null;
}

export async function submitContactAction(formData: FormData): Promise<FormState> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const name = line(field(formData, 'name'));
  const email = field(formData, 'email');
  const phone = phoneNumber(formData);
  const message = field(formData, 'message', MAX_MESSAGE);
  // The Subject dropdown picks the topic (and so the inbox).
  const topic = findEnquiryTopic(field(formData, 'subject'));

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = 'Enter your name.';
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = 'Enter a valid email address.';
  if (!message) fieldErrors.message = 'Enter a message.';
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  const sent = await sendEmail(
    submissionEmail({
      to: topic.inbox,
      replyTo: email,
      subject: `[Website] ${topic.label} from ${name}`,
      heading: `New website enquiry: ${topic.label}`,
      fields: [
        ['Name', name],
        ['Email', email],
        ['Phone', phone || 'Not given'],
        ['Subject', topic.label],
      ],
      message,
    }),
  );
  if (!sent.ok) return SENT_LATER;

  return {
    status: 'success',
    message: 'Thank you. Your message has been sent and our team will get back to you shortly.',
  };
}

export async function submitInquiryAction(formData: FormData): Promise<FormState> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const firstName = line(field(formData, 'firstName'));
  const lastName = line(field(formData, 'lastName'));
  const name = `${firstName} ${lastName}`.trim();
  const email = field(formData, 'email');
  const customerType = field(formData, 'customerType') === 'company' ? 'Company' : 'Individual';
  const company = line(field(formData, 'company'));
  const phone = phoneNumber(formData);
  const city = line(field(formData, 'city'));
  const country = line(field(formData, 'country'));
  const comments = field(formData, 'comments', MAX_MESSAGE);
  const productName = line(field(formData, 'product'));
  // Only known categories: the submitted slugs are looked up, never echoed.
  const ticked = new Set(formData.getAll('products'));
  const categories = productCategories
    .filter((category) => ticked.has(category.slug))
    .map((category) => category.title);
  const quantityText = field(formData, 'quantity', 10);
  const quantity = Number(quantityText);
  const timelineValue = field(formData, 'purchaseTimeline');
  const purchaseTimeline = purchaseTimelines.find((item) => item === timelineValue) ?? '';
  const supportTicked = new Set(formData.getAll('support'));
  const support = equipmentSupportOptions
    .filter((option) => supportTicked.has(option.value))
    .map((option) => option.label);

  const fieldErrors: Record<string, string> = {};
  if (!firstName) fieldErrors.firstName = 'Enter your first name.';
  if (!lastName) fieldErrors.lastName = 'Enter your last name.';
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = 'Enter a valid email address.';
  if (quantityText && !(Number.isInteger(quantity) && quantity >= 1 && quantity <= 100000)) {
    fieldErrors.quantity = 'Enter a whole number of 1 or more.';
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  const sent = await sendEmail(
    submissionEmail({
      to: contactDetails.salesEmail,
      replyTo: email,
      subject: `[Website] Product enquiry${productName ? `: ${productName}` : ''} from ${name}`,
      heading: 'New product enquiry',
      fields: [
        ['Name', name],
        [
          'Customer',
          customerType === 'Company' ? `Company: ${company || 'Not given'}` : 'Individual',
        ],
        ['Email', email],
        ['Phone', phone || 'Not given'],
        ['Location', [city, country].filter(Boolean).join(', ') || 'Not given'],
        ['Product', productName || 'Not specified'],
        ['Categories', categories.length > 0 ? categories.join(', ') : 'None selected'],
        ['Quantity', quantityText ? String(quantity) : 'Not given'],
        ['Purchase timeline', purchaseTimeline || 'Not given'],
        ['Training/demonstration', support.length > 0 ? support.join(', ') : 'Not requested'],
      ],
      message: comments || '(No comments)',
    }),
  );
  if (!sent.ok) return SENT_LATER;

  return {
    status: 'success',
    message:
      'Thank you. Your enquiry has been sent to our sales team, who will get back to you shortly.',
  };
}

export async function submitProjectEnquiryAction(formData: FormData): Promise<FormState> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const name = line(field(formData, 'name'));
  const company = line(field(formData, 'company'));
  const email = field(formData, 'email');
  const phone = phoneNumber(formData);
  const title = line(field(formData, 'title'));
  const serviceSlug = field(formData, 'service');
  const service = services.find((item) => item.slug === serviceSlug)?.title ?? '';
  const sectorValue = field(formData, 'sector');
  const sector = projectSectors.find((item) => item === sectorValue) ?? '';
  const location = line(field(formData, 'location'));
  const timeline = line(field(formData, 'timeline'));
  const scope = field(formData, 'scope', MAX_MESSAGE);
  const consent = field(formData, 'consent') === 'yes';

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = 'Enter your full name.';
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = 'Enter a valid email address.';
  if (!title) fieldErrors.title = 'Enter a project title.';
  if (!service) fieldErrors.service = 'Choose the service required.';
  if (!location) fieldErrors.location = 'Enter the project location.';
  if (!scope) fieldErrors.scope = 'Describe the scope of work.';
  if (!consent) fieldErrors.consent = 'Please agree so we can process your enquiry.';
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  const sent = await sendEmail(
    submissionEmail({
      to: contactDetails.projectsEmail,
      replyTo: email,
      subject: `[Website] Project enquiry: ${title} from ${name}`,
      heading: 'New project enquiry',
      fields: [
        ['Full name', name],
        ['Company/organisation', company || 'Not given'],
        ['Email', email],
        ['Telephone/WhatsApp', phone || 'Not given'],
        ['Project title', title],
        ['Service required', service],
        ['Industry', sector || 'Not given'],
        ['Project location', location],
        ['Expected timeline', timeline || 'Not given'],
      ],
      message: scope,
    }),
  );
  if (!sent.ok) return SENT_LATER;

  return {
    status: 'success',
    message:
      'Thank you. Your project enquiry has been sent to our projects team, who will get back to you shortly.',
  };
}
