import { contactDetails } from '@/config/contact';

/** Contact-form topics and the inbox each one is delivered to. */
export const enquiryTopics = [
  { value: 'general', label: 'General enquiry', inbox: contactDetails.email },
  {
    value: 'project',
    label: 'Project or survey request',
    inbox: contactDetails.projectsEmail,
  },
  {
    value: 'equipment',
    label: 'Equipment and sales',
    inbox: contactDetails.salesEmail,
  },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]['value'];

export function findEnquiryTopic(value: string) {
  return enquiryTopics.find((topic) => topic.value === value) ?? enquiryTopics[0];
}
