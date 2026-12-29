import type { Metadata } from 'next';
import {
  AppWindow,
  ChartNoAxesCombined,
  ClipboardCheck,
  Compass,
  Landmark,
  Route,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { InfrastructureBrands } from '@/components/infrastructure-brands';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { SolutionCard } from '@/components/solution-card';
import { createPageMetadata } from '@/lib/metadata';
import { assessmentEnquiryPath, enquiryTopics } from '@/lib/site';

export const metadata: Metadata = createPageMetadata({
  title: 'Services',
  description:
    'AI and digital transformation advisory, enterprise systems, managed cloud, monitoring, data protection, storage, DevOps and private AI infrastructure by Skymouse.',
  path: '/solutions',
});

const solutionAreas = [
  {
    title: 'Technology Consulting',
    icon: Compass,
    description: 'Get a clear plan for what to retain, integrate or replace before committing to a technology project.',
    capabilities: ['Discovery and requirements', 'Architecture and integration planning', 'Hosting options and delivery readiness'],
    action: 'Discuss Technology Consulting',
  },
  {
    title: 'Governance Technology',
    icon: ShieldCheck,
    description: 'Give boards and committees a shared record of meeting materials, decisions and follow-up actions.',
    capabilities: ['Board and committee workspaces', 'Controlled board-pack distribution', 'Resolutions and action registers'],
    action: 'Discuss Governance Technology',
  },
  {
    title: 'Enterprise Software',
    icon: AppWindow,
    description: 'Build software around the way your teams work when standard tools cannot meet your workflows or controls.',
    capabilities: ['Workflow and case management', 'Revenue, billing and performance systems', 'Data migration and integration'],
    action: 'Discuss an Application',
  },
  {
    title: 'Public-Sector Digital Systems',
    icon: Landmark,
    description: 'Digitise public services and internal processes with records, reporting and institutional oversight built into the design.',
    capabilities: ['Public-service and application portals', 'Regulatory and compliance workflows', 'Programme monitoring and reporting'],
    action: 'Discuss Public-Sector Systems',
  },
  {
    title: 'Digital Transformation',
    icon: Workflow,
    description: 'Redesign manual processes and build accessible websites and portals your teams can manage.',
    capabilities: ['Workflow digitisation', 'Corporate, property and research platforms', 'Content migration and accessibility'],
    action: 'Discuss Digital Transformation',
  },
  {
    title: 'Business Intelligence',
    icon: ChartNoAxesCombined,
    description: 'Connect data across operational systems and turn it into reports managers can use.',
    capabilities: ['Data integration and reconciliation', 'Database analysis and optimisation', 'Dashboards and management reporting'],
    action: 'Discuss Data and Reporting',
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology Designed Around the Way Institutions Work"
        description="Skymouse helps organisations replace fragmented processes, manual controls and disconnected tools with digital systems that improve visibility, accountability and execution."
        primaryAction={{ href: '/contact', label: 'Discuss Your Requirements' }}
        secondaryAction={{ href: '/products', label: 'Explore Products' }}
      />

      <Section muted id="ai-advisory" className="scroll-mt-28">
        <SectionHeading
          title="AI & Digital Transformation Advisory"
          description="We help Botswana businesses and institutions decide where AI, automation and digital technology can improve how they work. Start with the workflows that cost your team time, delay service or create avoidable rework."
        />
        <Card tone="dark" className="mt-7 grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{enquiryTopics.assessment}</h3>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/90">
              We review up to three workflows in one department, looking at how people work, what data
              and systems they rely on, and where process redesign or automation could help.
            </p>
            <Button href={assessmentEnquiryPath} variant="accent" surface="dark" className="mt-6">
              Enquire About the Assessment
            </Button>
          </div>
          <ul aria-label="Assessment deliverables" className="grid content-center gap-4 text-sm leading-6">
            <li className="flex gap-3">
              <ClipboardCheck size={21} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Workflow baseline and readiness findings</span>
            </li>
            <li className="flex gap-3">
              <ChartNoAxesCombined size={21} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Ranked opportunities with estimated benefits, risks and oversight needs</span>
            </li>
            <li className="flex gap-3">
              <Route size={21} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Executive readout and a 90-day roadmap with owners and decision points</span>
            </li>
          </ul>
        </Card>
      </Section>

      <Section muted>
        <SectionHeading title="Technology Services" />
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {solutionAreas.map((solution) => (
            <SolutionCard key={solution.title} {...solution} />
          ))}
        </div>
      </Section>

      <Section id="managed-infrastructure" className="scroll-mt-28">
        <SectionHeading
          title="Managed Infrastructure"
          description="Explore Skymouse's cloud, monitoring, database, backup, storage, DevOps and private AI infrastructure services. Scope and availability are confirmed through enquiry."
        />
        <InfrastructureBrands detailed />
      </Section>

      <Section>
        <SectionHeading
          title="Ways to Work with Skymouse"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">
              Project Delivery
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              A defined implementation with agreed scope, milestones and acceptance criteria.
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">
              Managed Service
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Ongoing hosting, monitoring, support, maintenance and improvement under a service
              agreement.
            </p>
          </Card>
        </div>
      </Section>

      <CTASection
        title="Discuss Your Requirements"
        description="Tell us which process or system you want to improve."
        primaryAction={{ href: '/contact', label: 'Discuss Your Requirements' }}
        secondaryAction={{ href: '/projects', label: 'See Selected Work' }}
      />
    </>
  );
}
