import Image from 'next/image';

import type { products } from '@/lib/products';

export function ProductLogo({ product }: { product: (typeof products)[number] }) {
  return (
    <Image
      src={product.logo.src}
      width={product.logo.width}
      height={product.logo.height}
      alt=""
      className="h-12 w-auto max-w-full object-contain object-left"
    />
  );
}
