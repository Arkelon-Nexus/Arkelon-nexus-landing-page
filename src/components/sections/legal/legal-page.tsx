import { Fragment, type ReactNode } from 'react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import type { LegalBlock, LegalDocument } from '@/content/legal';

// Emails and http(s) URLs become links; **bold** becomes <strong>. Order matters: the
// combined pattern is tried left to right.
const TOKEN =
  /(\*\*[^*]+\*\*|https?:\/\/[^\s]+[^\s.,;)]|[\w.+-]+@[\w-]+\.[\w.-]*\w|www\.[\w-]+\.[\w.-]*\w)/g;
const linkClassName = 'text-heading underline underline-offset-2 hover:text-primary';

/** Renders legal text with automatic links and **bold**. */
function LegalRichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        const key = `${index}-${part}`;
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={key} className="font-bold text-heading">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (/^https?:\/\//.test(part)) {
          return (
            <AppLink key={key} href={part} className={linkClassName}>
              {part}
            </AppLink>
          );
        }
        if (part.startsWith('www.')) {
          return (
            <AppLink key={key} href={`https://${part}`} className={linkClassName}>
              {part}
            </AppLink>
          );
        }
        if (/^[\w.+-]+@[\w-]+\./.test(part)) {
          return (
            <a key={key} href={`mailto:${part}`} className={linkClassName}>
              {part}
            </a>
          );
        }
        return <Fragment key={key}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }): ReactNode {
  switch (block.kind) {
    case 'h':
      return <h3 className="mt-4 text-title-medium font-bold text-heading">{block.text}</h3>;
    case 'list':
      return (
        <ul className="list-disc space-y-1 pl-6 marker:text-heading">
          {block.items.map((item) => (
            <li key={item}>
              <LegalRichText text={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p>
          <LegalRichText text={block.text} />
        </p>
      );
  }
}

const number = (index: number) => String(index + 1).padStart(2, '0');

/**
 * Privacy Policy / Cookie Policy / Terms layout: a tinted title band with breadcrumbs,
 * then an "On this page" list (sticky on large screens) beside the numbered sections.
 */
export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <section
        className="bg-background-subtle py-section-sm lg:py-section"
        aria-labelledby="legal-title"
      >
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-label-large uppercase text-primary-strong">
              <li className="flex items-center gap-2">
                <AppLink href={routes.home} className="hover:underline">
                  Home
                </AppLink>
                <span aria-hidden="true">/</span>
              </li>
              <li aria-current="page">{document.crumb}</li>
            </ol>
          </nav>
          <SectionHeading id="legal-title" as="h1" title={document.title} className="mt-6" />
          {document.intro ? (
            <p className="mt-6 text-body-large text-body">{document.intro}</p>
          ) : null}
        </Container>
      </section>

      <Container className="grid gap-10 py-section-sm lg:grid-cols-legal lg:gap-16 lg:py-section">
        <nav aria-labelledby="legal-toc-title" className="lg:sticky lg:top-8 lg:self-start">
          <h2 id="legal-toc-title" className="text-label-large uppercase text-primary-strong">
            On this page
          </h2>
          <ol className="mt-4 space-y-3 text-body-medium">
            {document.sections.map((section, index) => (
              <li key={section.id} className="flex gap-2">
                <span className="tabular-nums text-muted">{number(index)}</span>
                <a
                  href={`#${section.id}`}
                  className="font-medium text-heading hover:text-primary hover:underline"
                >
                  {section.navLabel ?? section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0">
          {document.draft ? (
            <aside className="rounded-control bg-background-subtle px-6 py-5">
              <p className="text-label-large uppercase text-primary-strong">Draft for review</p>
              <p className="mt-3 text-body-medium text-body">
                Policy details below are placeholders and should be confirmed before publication.
              </p>
            </aside>
          ) : null}

          <div className="mt-10 space-y-12">
            {document.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-28"
              >
                <h2 id={`${section.id}-title`} className="text-title-large font-bold text-heading">
                  <span className="mr-3 tabular-nums">{number(index)}</span>
                  {section.title}
                </h2>
                <div className="mt-4 space-y-3 text-body-large text-body md:text-justify">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
