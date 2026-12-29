import Image from 'next/image';
import { Landmark } from 'lucide-react';
import type { ProductEntry } from '@/lib/products';

export function ProductLogo({ product }: { product: ProductEntry }) {
  if (!product.logo) {
    return <span aria-hidden="true" className="inline-flex items-center gap-2.5 text-forest"><Landmark size={30} className="shrink-0" /><span className="text-xl font-bold tracking-tight">SHHA Revenue</span></span>;
  }
  return <Image src={product.logo.src} width={product.logo.width} height={product.logo.height} alt="" className="h-12 w-auto max-w-full object-contain object-left" />;
}
