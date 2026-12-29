import Link from 'next/link';

import { ArrowRight, ExternalLink } from 'lucide-react';

import { ProductLogo } from '@/components/product-logo';
import { Card } from '@/components/card';
import type { ProductEntry } from '@/lib/products';

export function ProductCard({ product }: { product: ProductEntry }) {
  return (
    <Card tone="dark" className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-5 inline-flex min-h-16 w-fit max-w-full items-center rounded-lg bg-white px-4 py-2">
        <ProductLogo product={product} />
      </div>
      <p className="text-sm font-semibold text-gold">{product.category}</p>
      <h3 className="mt-3 text-2xl font-semibold">{product.name}</h3>
      <p className="mt-3 text-base leading-7 text-white/80">{product.summary}</p>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-sm font-semibold underline-offset-4">
        <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-2 underline" aria-label={`Explore ${product.name}`}>Explore Product<ArrowRight size={16} aria-hidden="true" /></Link>
        {product.website && <a href={product.website} className="inline-flex items-center gap-2 text-gold underline">{product.domain}<ExternalLink size={14} aria-hidden="true" /></a>}
      </div>
    </Card>
  );
}
