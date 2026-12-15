import type { Metadata } from 'next';
import { ChartNoAxesCombined, ClipboardCheck, Route } from 'lucide-react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { assessmentEnquiryPath, enquiryTopics } from '@/lib/site';

export const metadata: Metadata = createPageMetadata({
  title: 'Services',
  description:
    'AI and digital transformation advisory, governance technology, enterprise systems and digital platforms from Skymouse.',
  path: '/solutions',
});

const solutionAreas = [
  {
    title: 'Technology Consulting',
    problem:
      'Teams planning a major technology change need a clear view of what to retain, integrate or replace.',
    approach:
      'We assess the operating environment, clarify requirements and develop an architecture and delivery plan.',
    result:
      'Decision-makers can choose a practical next step with a clear view of delivery and support responsibilities.',
    capabilities: [
      'Discovery and requirements definition',
      'Technology and hosting options',
      'System architecture and integration planning',
      'Implementation and operational readiness',
    ],
    action: 'Discuss technology consulting',
  },
  {
    title: 'Governance technology',
    problem:
      'Boards, committees and executive teams generate decisions, obligations and institutional records that must be prepared, controlled, tracked and preserved.',
    approach:
      'We design platforms that turn governance from a collection of documents and email threads into a structured operating system.',
    result:
      'Meeting preparation, decision tracking and accountability become easier to manage and audit.',
    capabilities: [
      'Board and committee workspaces',
      'Meeting scheduling and preparation',
      'Agendas and board-pack distribution',
      'Controlled document access',
      'Resolutions and decision registers',
      'Action tracking and accountability',
    ],
    action: 'Discuss governance platforms',
  },
  {
    title: 'Enterprise Software',
    problem:
      'Generic off-the-shelf tools often fail when an organisation’s workflows, controls or reporting needs are specific.',
    approach:
      'We build purpose-designed software for organisations whose processes cannot be solved adequately by generic tools.',
    result:
      'The institution gets a system designed around the way work actually moves.',
    capabilities: [
      'Workflow and case-management systems',
      'Operational dashboards',
      'Revenue and billing support systems',
      'Performance-monitoring platforms',
      'Reporting and management information systems',
      'Data migration and integration',
    ],
    action: 'Discuss an application',
  },
  {
    title: 'Public-sector digital systems',
    problem:
      'Public institutions operate under specific governance, reporting, procurement, accountability and service-delivery requirements.',
    approach:
      'We design systems with those realities in mind, including records, reporting and executive oversight.',
    result:
      'Digital services are aligned with institutional controls and can be managed with greater confidence.',
    capabilities: [
      'Institutional performance platforms',
      'Public-service portals',
      'Regulatory and compliance workflows',
      'Programme and project monitoring',
      'Municipal and revenue-process support',
      'Executive and statutory reporting',
    ],
    action: 'Talk about public-sector systems',
  },
  {
    title: 'Digital Transformation',
    problem:
      'A serious institutional website must serve as a publishing platform, service channel and public record without becoming difficult to maintain.',
    approach:
      'We create modern websites and portals that are credible, accessible, maintainable and easy for authorised teams to manage.',
    result:
      'The institution has a dependable public-facing platform that can grow without losing control.',
    capabilities: [
      'Process redesign and workflow digitisation',
      'Corporate and institutional websites',
      'Property and portfolio platforms',
      'Research and knowledge portals',
      'Application and opportunity portals',
      'Content architecture and migration',
      'Accessibility and performance optimisation',
    ],
    action: 'Discuss a digital platform',
  },
  {
    title: 'Managed open-source infrastructure',
    problem:
      'Open-source platforms provide independence, but they still require responsible deployment and management.',
    approach:
      'Skymouse can configure, host, integrate and support selected platforms as managed services.',
    result:
      'The organisation gains capability without surrendering control of its infrastructure.',
    capabilities: [
      'Private-cloud and collaboration platforms',
      'Digital-signature and approval systems',
      'Document and knowledge management',
      'Secure VPS and container hosting',
      'Backups and disaster-recovery planning',
      'Monitoring, patching and maintenance',
    ],
    action: 'Discuss managed infrastructure',
  },
  {
    title: 'Business Intelligence',
    problem:
      'Institutions often have valuable data trapped across spreadsheets, legacy databases and departmental applications.',
    approach:
      'We help make that data usable without pretending every existing system must be discarded.',
    result:
      'Operational information becomes more reliable, connected and available for decisions.',
    capabilities: [
      'Database analysis and remediation',
      'SQL development and optimisation',
      'API design and systems integration',
      'Data migration and reconciliation',
      'Management reports and dashboards',
      'Legacy accounting and operational-system integration',
    ],
    action: 'Discuss data and integration',
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology designed around the way institutions actually work."
        description="Skymouse helps organisations replace fragmented processes, manual controls and disconnected tools with digital systems that improve visibility, accountability and execution."
        primaryAction={{ href: '/contact', label: 'Discuss your requirements' }}
        secondaryAction={{ href: '/products', label: 'Explore products' }}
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
              Enquire about the assessment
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

      <Section>
        <SectionHeading
          title="Ways to work with Skymouse"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">
              Project delivery
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              A defined implementation with agreed scope, milestones and acceptance criteria.
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green">
              Managed service
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Ongoing hosting, monitoring, support, maintenance and improvement under a service
              agreement.
            </p>
          </Card>
        </div>
      </Section>

      <Section muted>
        <SectionHeading
          title="Technology services"
        />
        <div className="mt-8 grid gap-5">
          {solutionAreas.map((solution) => (
            <Card key={solution.title} className="p-6">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-green">
                    {solution.title}
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">Problem</p>
                      <p className="mt-2 text-sm leading-7 text-muted">{solution.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">Approach</p>
                      <p className="mt-2 text-sm leading-7 text-muted">{solution.approach}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">Result</p>
                      <p className="mt-2 text-sm leading-7 text-muted">{solution.result}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-muted p-5">
                  <p className="text-sm font-semibold text-ink">Representative capabilities</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                    {solution.capabilities.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Button href="/contact" variant="secondary">
                      {solution.action}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <CTASection
        title="Discuss your requirements"
        description="Tell us which process or system you want to improve."
        primaryAction={{ href: '/contact', label: 'Discuss your requirements' }}
        secondaryAction={{ href: '/projects', label: 'See selected work' }}
      />
    </>
  );
}
