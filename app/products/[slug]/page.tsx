import { notFound } from 'next/navigation';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ProductLogo } from '@/components/product-logo';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { products } from '@/lib/products';
import { contactLinks } from '@/lib/site';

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
    title: `${product.name} ${product.category}`,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  const isKonvox = product.slug === 'konvox';

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.description}
        primaryAction={isKonvox
          ? { href: contactLinks.konvoxDemo, label: 'Book a Konvox Demo' }
          : { href: product.website, label: `Visit ${product.domain}` }}
        secondaryAction={isKonvox
          ? { href: product.website, label: `Visit ${product.domain}` }
          : { href: contactLinks.kwikslipEnquiry, label: 'Enquire about Kwikslip' }}
      >
        <Card className="flex min-h-28 max-w-sm items-center px-6 py-5">
          <ProductLogo product={product} />
        </Card>
      </PageHero>
      <Section muted>
        <SectionHeading title={`What ${product.name} is built to do`} />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {product.capabilities.map((capability) => (
            <li key={capability}><Card className="h-full p-6">{capability}</Card></li>
          ))}
        </ul>
        {isKonvox ? (
          <div className="mt-6">
            <Button href={contactLinks.konvoxEnquiry} variant="secondary">Email us about a demo</Button>
          </div>
        ) : null}
      </Section>
    </>
  );
}
