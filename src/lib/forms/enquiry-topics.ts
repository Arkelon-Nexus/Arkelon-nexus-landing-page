import { contactDetails } from '@/config/contact';

/**
 * Contact-form subjects and the inbox each one is delivered to. Project requests have
 * their own Project Enquiry form (projects@); corporate resources are a download.
 */
export const enquiryTopics = [
  { value: 'general', label: 'General enquiry', inbox: contactDetails.email },
  { value: 'equipment', label: 'Equipment and sales', inbox: contactDetails.salesEmail },
  { value: 'support', label: 'Technical support', inbox: contactDetails.salesEmail },
  { value: 'partnership', label: 'Partnership opportunities', inbox: contactDetails.email },
  { value: 'demo', label: 'Request a demo', inbox: contactDetails.salesEmail },
  { value: 'training', label: 'Training programmes', inbox: contactDetails.email },
  {
    value: 'capability',
    label: 'Corporate capability statement',
    inbox: contactDetails.email,
  },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]['value'];

export function isEnquiryTopic(value: string | null): value is EnquiryTopic {
  return enquiryTopics.some((topic) => topic.value === value);
}

export function findEnquiryTopic(value: string) {
  return enquiryTopics.find((topic) => topic.value === value) ?? enquiryTopics[0];
}

/** Sectors for the Project Enquiry form (the "Industries We Serve" on the home page). */
export const projectSectors = [
  'Infrastructure & Construction',
  'Oil, Gas & Energy',
  'Water, Marine & Coastal',
  'Land Development & Real Estate',
  'Agriculture & Agribusiness',
  'Government, Institutions & Utilities',
  'Other',
] as const;

/** Industry page slug → sector option, for `/project-enquiry?sector=<slug>` links. */
const sectorBySlug: Record<string, (typeof projectSectors)[number]> = {
  'infrastructure-construction': 'Infrastructure & Construction',
  'oil-gas-energy': 'Oil, Gas & Energy',
  'water-marine-coastal': 'Water, Marine & Coastal',
  'land-development-real-estate': 'Land Development & Real Estate',
  'agriculture-agribusiness': 'Agriculture & Agribusiness',
  'government-institutions-utilities': 'Government, Institutions & Utilities',
};

export function sectorFromSlug(slug: string | null): string {
  return (slug && sectorBySlug[slug]) || '';
}

/** Equipment enquiry: when the visitor expects to buy (server accepts only these). */
export const purchaseTimelines = [
  'Immediately',
  'Within 1 month',
  '1 to 3 months',
  '3 to 6 months',
  'More than 6 months',
  'Just researching',
] as const;

/** Equipment enquiry: extra support the visitor can ask for (value → label). */
export const equipmentSupportOptions = [
  { value: 'training', label: 'Training' },
  { value: 'demo', label: 'Product demonstration' },
] as const;
