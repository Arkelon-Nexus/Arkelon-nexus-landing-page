/**
 * Blog topics. Each post has one topic (the blue label on its card); topics roll up
 * into the filter tabs on /blog. Add a topic here and it appears in the admin
 * editor, on cards and under its filter automatically.
 */
export interface BlogFilter {
  slug: string;
  label: string;
}

export interface BlogTopic {
  slug: string;
  label: string;
  /** Filter tab this topic is listed under. */
  filter: string;
}

export const blogFilters: readonly BlogFilter[] = [
  { slug: 'surveying-gis', label: 'Surveying & GIS' },
  { slug: 'equipment', label: 'Equipment' },
  { slug: 'agriculture', label: 'Agriculture' },
  { slug: 'training', label: 'Training' },
];

export const blogTopics: readonly BlogTopic[] = [
  { slug: 'surveying', label: 'Surveying', filter: 'surveying-gis' },
  { slug: 'gis', label: 'GIS & Spatial Intelligence', filter: 'surveying-gis' },
  { slug: 'hydrography', label: 'Hydrography', filter: 'surveying-gis' },
  { slug: 'engineering', label: 'Engineering', filter: 'surveying-gis' },
  { slug: 'gnss-equipment', label: 'GNSS & Equipment', filter: 'equipment' },
  { slug: 'precision-agriculture', label: 'Precision Agriculture', filter: 'agriculture' },
  { slug: 'training-support', label: 'Training & Support', filter: 'training' },
];

export const DEFAULT_TOPIC = 'surveying';

const topicsBySlug = new Map(blogTopics.map((topic) => [topic.slug, topic]));
const filterSlugs = new Set(blogFilters.map((filter) => filter.slug));

export function getTopicLabel(slug: string): string {
  return topicsBySlug.get(slug)?.label ?? slug;
}

export function isTopic(slug: string): boolean {
  return topicsBySlug.has(slug);
}

export function isFilter(slug: string): boolean {
  return filterSlugs.has(slug);
}

/** Topic slugs listed under a filter tab. */
export function topicsForFilter(filter: string): string[] {
  return blogTopics.filter((topic) => topic.filter === filter).map((topic) => topic.slug);
}
