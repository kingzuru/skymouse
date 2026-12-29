import { notFound } from 'next/navigation';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ProductLogo } from '@/components/product-logo';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { products } from '@/lib/products';
import { contactLinks, shhaEnquiryPath } from '@/lib/site';

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function getProduct(slug: string) {
  const product = products.find((entry) => entry.slug === slug);
  if (!product) notFound();
  return product;
}

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  return createPageMetadata({
    title: product.slug === 'shha-revenue' ? product.name : `${product.name} ${product.category}`,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  const isKonvox = product.slug === 'konvox';
  const isShha = product.slug === 'shha-revenue';

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.description}
        primaryAction={isKonvox
          ? { href: contactLinks.konvoxDemo, label: 'Book a Konvox Demo' }
          : isShha ? { href: shhaEnquiryPath, label: 'Discuss SHHA Revenue' } : { href: product.website!, label: `Visit ${product.domain}` }}
        secondaryAction={isKonvox
          ? { href: product.website!, label: `Visit ${product.domain}` }
          : isShha ? { href: '/projects/municipal-revenue-and-billing-support', label: 'Read the Case Study' } : { href: contactLinks.kwikslipEnquiry, label: 'Enquire About Kwikslip' }}
      >
        <Card className="flex min-h-28 max-w-sm items-center px-6 py-5">
          <ProductLogo product={product} detail />
        </Card>
      </PageHero>
      <Section muted>
        <SectionHeading title={isShha ? "Revenue Management Capabilities" : `What ${product.name} Is Built to Do`} />
        <ul className={`mt-8 grid gap-5 md:grid-cols-2 ${isShha ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {product.capabilities.map((capability) => (
            <li key={capability}><Card className="h-full p-6">{capability}</Card></li>
          ))}
        </ul>
        {isShha && (
          <Card className="mt-8 p-6 sm:p-8">
            <h3 className="text-xl font-semibold">A Wider Revenue Management Engagement</h3>
            <p className="mt-3 max-w-3xl leading-7 text-muted">The current desktop application focuses on Service Levy. Skymouse’s broader SHHA engagement also encompasses Turnkey Housing and Building Materials Loan revenue processes, Microsoft Dynamics GP integration, billing continuity and dedicated revenue reporting. These are distinct from the current application’s scope.</p>
            <Button href="/projects/municipal-revenue-and-billing-support" variant="secondary" className="mt-5">Explore the Council Revenue Case Study</Button>
          </Card>
        )}
        {isKonvox ? (
          <div className="mt-6">
            <Button href={contactLinks.konvoxEnquiry} variant="secondary">Email Us About a Demo</Button>
          </div>
        ) : null}
      </Section>
    </>
  );
}
