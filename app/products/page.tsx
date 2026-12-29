import { CTASection } from '@/components/cta-section';
import { PageHero } from '@/components/page-hero';
import { ProductCard } from '@/components/product-card';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/metadata';
import { products } from '@/lib/products';
import { contactLinks } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'Products',
  description: 'Explore Konvox Digital Boards, SHHA Revenue Management & Intelligence and Kwikslip Business Management, built by Skymouse.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software Built by Skymouse"
        description="Konvox supports governance teams; SHHA Revenue delivers council revenue intelligence; Kwikslip helps small businesses manage billing and payments."
        primaryAction={{ href: contactLinks.konvoxDemo, label: 'Book a Konvox Demo' }}
        secondaryAction={{ href: '/contact', label: 'Ask About a Product' }}
      />
      <Section muted>
        <SectionHeading title="Our Product Portfolio" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </Section>
      <CTASection
        title="Need a System Built Around Your Workflow?"
        description="Talk to us about enterprise software, integrations and consulting."
        primaryAction={{ href: '/solutions', label: 'Explore Our Services' }}
      />
    </>
  );
}
