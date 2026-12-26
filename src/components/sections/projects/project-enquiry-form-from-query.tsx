'use client';

import { useSearchParams } from 'next/navigation';

import { sectorFromSlug } from '@/lib/forms/enquiry-topics';

import { ProjectEnquiryForm } from './project-enquiry-form';

/** Project Enquiry form with `?sector=<industry slug>` preselected (industry page CTAs). */
export function ProjectEnquiryFormFromQuery() {
  const sector = sectorFromSlug(useSearchParams().get('sector'));
  return <ProjectEnquiryForm key={sector} initialSector={sector} />;
}
