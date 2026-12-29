import { Boxes, Compass, Handshake, Workflow } from 'lucide-react';
import Link from 'next/link';
import { BotswanaPhoto } from '@/components/botswana-photo';
import { Card } from '@/components/card';
import { CTASection } from '@/components/cta-section';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({ title: 'About Us', description: siteConfig.description, path: '/about' });

const capabilities = [
  { title: 'Product & Technology Leadership', icon: Compass, text: 'Product strategy, architecture and technical direction grounded in the needs of the organisation.' },
  { title: 'Engineering & Innovation', icon: Boxes, text: 'Software, integrations, reporting and infrastructure that turn ideas into maintainable systems.' },
  { title: 'Business & Transformation', icon: Workflow, text: 'Process design, technology advisory and practical change that connects digital investments to operational results.' },
  { title: 'Specialist Partnerships', icon: Handshake, text: 'A trusted network of independent specialists and delivery partners brought together around the requirements of each engagement.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Skymouse" title="People. Ideas. Technology. Partnerships." description="A Botswana-owned technology company that builds digital products, enterprise solutions and technology-enabled businesses."
        primaryAction={{ href: '/projects', label: 'See Our Work' }} secondaryAction={{ href: '/opportunities', label: 'Work with Us' }}>
        <BotswanaPhoto photo="collaboration" priority />
      </PageHero>
      <Section muted>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div><p className="text-5xl font-semibold tracking-tight text-forest sm:text-6xl">2009</p><p className="mt-2 font-medium text-muted">Established in Botswana</p></div>
          <div><h2 className="text-3xl font-semibold">Our Story</h2>
            <p className="mt-4 max-w-3xl leading-7 text-muted">Skymouse began in software development. Working with institutions and businesses taught us that successful technology extends well beyond code: it requires an understanding of people, processes, accountability, existing systems and long-term ownership.</p>
            <p className="mt-4 max-w-3xl leading-7 text-muted">Today, we combine product development, enterprise systems, digital transformation and managed infrastructure. Our ambition is to build sustainable technology capability in Botswana that can serve organisations across borders.</p></div>
        </div>
      </Section>
      <Section>
        <SectionHeading title="What We Believe" description="Technology should solve real operating problems, improve visibility and leave organisations with stronger capability." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Start with the Operating Problem', 'Understand how decisions, work and information flow before recommending technology.'],
            ['Build for Ownership', 'Use maintainable architectures and open standards where they support long-term control and portability.'],
            ['Stay Close to Delivery', 'Connect strategy, engineering, deployment, adoption and support instead of treating them as isolated activities.'],
          ].map(([title, text]) => <Card key={title} className="p-6"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></Card>)}
        </div>
      </Section>
      <Section muted>
        <SectionHeading title="What We Bring Together" description="Complementary capabilities assembled around each product or engagement." />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {capabilities.map(({ title, text, icon: Icon }) => <Card key={title} className="p-6"><Icon size={28} className="mb-4 text-forest" aria-hidden="true" /><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></Card>)}
        </div>
      </Section>
      <Section>
        <SectionHeading title="Enterprise Solutions in Practice" description="Our products and delivery experience address recurring challenges in governance, revenue and business operations." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Konvox Digital Boards', 'Controlled board and committee workflows, institutional records and accountability.', '/products/konvox'],
            ['SHHA Revenue Management & Intelligence', 'Council revenue processes, Service Levy, debtor visibility and financial reporting.', '/products/shha-revenue'],
            ['Kwikslip', 'Customer management, quotations, invoicing and payment follow-up for small businesses.', '/products/kwikslip'],
          ].map(([title, text, href]) => <Card key={title} className="flex flex-col p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 flex-1 leading-7 text-muted">{text}</p><Link className="mt-5 font-semibold text-forest underline" href={href}>Explore Product</Link></Card>)}
        </div>
      </Section>
      <Section muted>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="text-3xl font-semibold">People &amp; Partnerships</h2><p className="mt-4 max-w-2xl leading-7 text-muted">Skymouse is founder-led, with product and technology direction led by Phemelo Khetho. We operate with a trusted core and collaborate with independent specialists and project-based partners, aligning the right expertise to each engagement.</p><Link href="/opportunities#partnerships" className="mt-5 inline-block font-semibold text-forest underline">Explore Partnership Opportunities</Link></div>
          <div><h2 className="text-3xl font-semibold">Where We’re Going</h2><p className="mt-4 max-w-2xl leading-7 text-muted">We are building reusable products, dependable enterprise solutions and infrastructure capability for the long term. We aim to combine African insight with global technology standards while keeping ownership, accountability and real business value at the centre.</p></div>
        </div>
      </Section>
      <CTASection title="Let's Build Something That Matters" description="Talk to us about a product, institutional challenge or partnership." primaryAction={{ href: '/contact', label: 'Start a Conversation' }} secondaryAction={{ href: '/solutions', label: 'Explore Our Services' }} />
    </>
  );
}
