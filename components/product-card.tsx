import Link from 'next/link';

import { Card } from '@/components/card';
import type { products } from '@/lib/products';

export function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <Card className="flex h-full flex-col bg-forest-deep p-6 text-white sm:p-8">
      <p className="text-sm font-semibold text-gold">{product.category}</p>
      <h3 className="mt-3 text-3xl font-semibold">{product.name}</h3>
      <p className="mt-3 text-base leading-7 text-white/80">{product.summary}</p>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-sm font-semibold underline-offset-4">
        <Link href={`/products/${product.slug}`} className="underline">Explore {product.name}</Link>
        <a href={product.website} className="text-gold underline">{product.domain}</a>
      </div>
    </Card>
  );
}
