import type { Metadata } from 'next';
import Link from 'next/link';

import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { PageHero } from '@/components/page-hero';
import { ProductCard } from '@/components/product-card';
import { ProjectCard } from '@/components/project-card';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { featuredProjects } from '@/lib/portfolio';
import { products } from '@/lib/products';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = createPageMetadata({
  title: 'Building Technology. Creating Business Value.',
  description: siteConfig.description,
  path: '/',
});

const capabilities = [
  { title: 'Enterprise Software', description: 'Governance, operational workflows and systems built around the way organisations work.' },
  { title: 'Digital Transformation', description: 'Redesign processes and connect existing systems, data and services.' },
  { title: 'Business Intelligence', description: 'Turn operational data into reports and dashboards people can act on.' },
  { title: 'Technology Consulting', description: 'Plan technology investments, system architecture and delivery.' },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.footerStatement}
        title="Building Technology. Creating Business Value."
        description={siteConfig.description}
        primaryAction={{ href: '/products', label: 'Explore Our Products', variant: 'accent' }}
        secondaryAction={{ href: '/opportunities', label: 'Work With Us' }}
      >
        <Card className="bg-forest-deep p-6 text-white sm:p-8">
          <h2 className="text-2xl font-semibold">Technology for businesses and institutions</h2>
          <p className="mt-4 text-base leading-7 text-white/80">
            We develop digital products and enterprise solutions that help organisations operate, grow
            and transform.
          </p>
          <Link href="/contact" className="mt-5 inline-block font-semibold text-gold underline underline-offset-4">
            Discuss a project
          </Link>
        </Card>
      </PageHero>

      <Section>
        <SectionHeading title="Our Products" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHeading title="Our Capabilities" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((capability) => (
            <Card key={capability.title} className="p-6">
              <h3 className="text-lg font-semibold text-ink">{capability.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{capability.description}</p>
            </Card>
          ))}
        </div>
        <Link href="/solutions" className="mt-6 inline-block font-semibold text-green underline underline-offset-4">
          Explore our services
        </Link>
      </Section>

      <Section>
        <SectionHeading title="Building Solutions That Matter" description="Selected work in governance, property and research." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-green underline-offset-4">
          <Link className="underline" href="/projects">Our Work</Link>
          <Link className="underline" href="/about">Our Approach</Link>
          <Link className="underline" href="/opportunities#partnerships">Partnerships</Link>
        </div>
      </Section>

      <CTASection
        title="Build the future with us."
        description="Explore career, consulting and business partnership opportunities at Skymouse."
        primaryAction={{ href: '/opportunities', label: 'View opportunities' }}
      />
    </>
  );
}
