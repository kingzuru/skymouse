import Image from 'next/image';
import type { ProductEntry } from '@/lib/products';

export function ProductLogo({ product, detail = false }: { product: ProductEntry; detail?: boolean }) {
  const size = product.slug === 'shha-revenue' ? (detail ? 'h-24' : 'h-16') : 'h-12';
  return <Image src={product.logo.src} width={product.logo.width} height={product.logo.height} alt="" className={`${size} w-auto max-w-full object-contain object-left`} />;
}
