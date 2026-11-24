import { ArrowLeft } from 'lucide-react';

import { Reveal } from '@/components/motion/reveal';
import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import type { ProductSpecSection } from '@/types/content';

interface ProductSpecsSectionProps {
  productName: string;
  sections: readonly ProductSpecSection[];
  inquiryHref: string;
  /** Category page the visitor came from. */
  back: { href: string; label: string };
}

/** Specification sheet: label/value rows grouped under uppercase headings. */
export function ProductSpecsSection({
  productName,
  sections,
  inquiryHref,
  back,
}: ProductSpecsSectionProps) {
  return (
    <section aria-label={`${productName} specifications`}>
      <Container className="py-section-sm lg:py-12">
        <AppLink
          href={back.href}
          className="group mb-8 inline-flex items-center gap-2 text-label-large text-primary hover:underline"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-base group-hover:-translate-x-1"
          />
          Back to {back.label}
        </AppLink>
        <div className="space-y-8">
          {sections.map((section, index) => (
            <Reveal key={section.title} from={index % 2 === 0 ? 'left' : 'right'} amount={0.1}>
              <h2 className="text-title-large font-bold uppercase text-heading">{section.title}</h2>
              <dl className="mt-2">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-x-8 border-b border-border py-2 text-body-large sm:grid-cols-2 sm:border-0 sm:py-0.5"
                  >
                    <dt className="font-medium text-heading sm:font-normal">{row.label}</dt>
                    <dd className="text-body">
                      {row.values.map((value) => (
                        <span key={value} className="block">
                          {value}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>

        <Reveal from="bottom" className="mt-12">
          <ButtonLink href={inquiryHref} variant="accent" size="lg" className="rounded-none px-5">
            Product Inquiry
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
