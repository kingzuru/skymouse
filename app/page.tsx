import type { Metadata } from 'next';
import Link from 'next/link';
import { ChartNoAxesCombined, Compass, Layers3, Workflow } from 'lucide-react';

import { BotswanaPhoto } from '@/components/botswana-photo';

import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { InfrastructureBrands } from '@/components/infrastructure-brands';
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
  { title: 'Enterprise Software', icon: Layers3, description: 'Governance, operational workflows and systems built around the way organisations work.' },
  { title: 'Digital Transformation', icon: Workflow, description: 'Redesign processes and connect existing systems, data and services.' },
  { title: 'Business Intelligence', icon: ChartNoAxesCombined, description: 'Turn operational data into reports and dashboards people can act on.' },
  { title: 'Technology Consulting', icon: Compass, description: 'Plan technology investments, system architecture and delivery.' },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        id="hero"
        tone="dark"
        eyebrow={siteConfig.footerStatement}
        title="Building Technology. Creating Business Value."
        description={siteConfig.description}
        primaryAction={{ href: '/products', label: 'Explore Our Products', variant: 'accent' }}
        secondaryAction={{ href: '/opportunities', label: 'Work with Us' }}
      >
        <BotswanaPhoto photo="softwareTeam" priority />
      </PageHero>

      <Section id="features" className="scroll-mt-28">
        <SectionHeading title="Our Products" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      <Section id="services" className="scroll-mt-28" muted>
        <SectionHeading title="Our Capabilities" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((capability) => (
            <Card key={capability.title} className="p-6">
              <span className="mb-4 inline-flex rounded-lg bg-surface-green p-2.5 text-forest">
                <capability.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-ink">{capability.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{capability.description}</p>
            </Card>
          ))}
        </div>
        <Link href="/solutions" className="mt-6 inline-block font-semibold text-green underline underline-offset-4">
          Explore Our Services
        </Link>
      </Section>

      <Section id="managed-infrastructure" className="scroll-mt-28">
        <SectionHeading
          title="Managed Infrastructure"
          description="Hosting and monitoring that help you keep your digital systems running beyond launch."
        />
        <InfrastructureBrands />
      </Section>

      <Section id="about" className="scroll-mt-28">
        <SectionHeading title="Building Solutions That Matter" description="Selected work in governance, council revenue, property and research." />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
        title="Build the Future with Us"
        description="Explore career, consulting and business partnership opportunities at Skymouse."
        primaryAction={{ href: '/opportunities', label: 'View Opportunities' }}
      />
    </>
  );
}
