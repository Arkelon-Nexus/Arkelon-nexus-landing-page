import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { selectedProjects, technicalExperience } from '@/content/projects';
import type { Project } from '@/types/content';

interface ProjectField {
  key: Exclude<keyof Project, 'title'>;
  label: string;
}

const projectFields: readonly ProjectField[] = [
  { key: 'client', label: 'Client / Employer' },
  { key: 'location', label: 'Location' },
  { key: 'period', label: 'Date' },
  { key: 'role', label: 'Services / Role' },
];

const cellClassName = 'border border-border-table px-3 py-4 align-top text-body-medium';

interface ProjectGroup {
  id: string;
  title: string;
  projects: readonly Project[];
}

const projectGroups: readonly ProjectGroup[] = [
  {
    id: 'selected-projects-title',
    title: 'Selected Project Experience',
    projects: selectedProjects,
  },
  {
    id: 'technical-experience-title',
    title: 'Technical Experience',
    projects: technicalExperience,
  },
];

/**
 * One experience table. A true table on desktop; below `lg` five columns cannot
 * fit, so the same data is shown as stacked cards. Only one version is displayed
 * (and exposed to assistive technology) at a time.
 */
function ProjectTable({ id, title, projects }: ProjectGroup) {
  return (
    <div>
      <Reveal from="left">
        <h2
          id={id}
          className="mb-6 text-headline-small font-bold uppercase text-heading-navy lg:mb-8"
        >
          {title}
        </h2>
      </Reveal>

      <Reveal from="bottom" amount={0.05} className="hidden lg:block">
        <table aria-labelledby={id} className="w-full table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-1/5" />
            <col className="w-1/5" />
            <col className="w-1/6" />
            <col className="w-1/12" />
            <col />
          </colgroup>
          <thead className="bg-surface-table text-heading-inverse">
            <tr>
              <th scope="col" className="px-3 py-3 text-title-medium font-bold">
                Top Selected Projects
              </th>
              {projectFields.map((field) => (
                <th key={field.key} scope="col" className="px-3 py-3 text-title-medium font-bold">
                  {field.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.title}
                className="transition-colors duration-fast hover:bg-secondary"
              >
                <th scope="row" className={`${cellClassName} font-bold text-heading`}>
                  {project.title}
                </th>
                {projectFields.map((field) => (
                  <td key={field.key} className={`${cellClassName} text-body`}>
                    {project[field.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <ul aria-labelledby={id} className="space-y-6 lg:hidden">
        {projects.map((project) => (
          <Reveal
            as="li"
            key={project.title}
            from="bottom"
            className="overflow-hidden rounded-card border border-border-table"
          >
            <h3 className="bg-surface-table px-4 py-3 text-title-medium font-bold text-heading-inverse">
              {project.title}
            </h3>
            <dl className="grid gap-4 p-4 sm:grid-cols-2">
              {projectFields.map((field) => (
                <div key={field.key} className={field.key === 'role' ? 'sm:col-span-2' : undefined}>
                  <dt className="text-label-medium uppercase text-muted">{field.label}</dt>
                  <dd className="mt-1 text-body-medium text-body">{project[field.key]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/** Project experience: recent selected projects, then the team's technical experience. */
export function ProjectsTableSection() {
  return (
    <Section spacing="lg" aria-label="Project experience">
      <Container className="space-y-12 lg:space-y-16">
        {projectGroups.map((group) => (
          <ProjectTable key={group.id} {...group} />
        ))}
      </Container>
    </Section>
  );
}
