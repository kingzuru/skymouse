import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { infrastructureEnquiryPath } from '@/lib/site';

const brands = [
  {
    slug: 'mousecloud',
    name: 'MouseCloud',
    logo: '/images/products/mousecloud-logo.webp',
    description: 'Managed cloud hosting and infrastructure for websites, applications and selected open-source platforms.',
    capabilities: [
      'VPS, container and private-cloud hosting',
      'Application deployment and infrastructure maintenance',
      'Backups and recovery planning',
    ],
  },
  {
    slug: 'mousewatch',
    name: 'MouseWatch',
    logo: '/images/products/mousewatch-logo.webp',
    description: 'Infrastructure monitoring to help identify availability issues and expiring SSL certificates.',
    capabilities: [
      'Website and service availability monitoring',
      'SSL certificate expiry monitoring',
      'Email and Telegram alert notifications',
    ],
  },
] as const;

export function InfrastructureBrands({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="mt-7 grid gap-5 md:grid-cols-2">
      {brands.map((brand) => (
        <article
          key={brand.slug}
          id={detailed ? brand.slug : undefined}
          className="flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7"
          aria-label={brand.name}
        >
          <h3 className="w-full max-w-[22rem]">
            <Image
              src={brand.logo}
              width={1200}
              height={280}
              alt={brand.name}
              className="h-auto w-full"
            />
          </h3>
          <p className="mt-5 text-base leading-7 text-muted">{brand.description}</p>
          {detailed ? (
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink marker:text-green">
              {brand.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          ) : null}
          <div className="mt-auto pt-5">
            <Link
              href={detailed ? infrastructureEnquiryPath(brand.slug) : `/solutions#${brand.slug}`}
              className="flex min-h-11 items-center justify-between gap-3 border-t border-border pt-2 text-sm font-semibold text-forest underline underline-offset-4"
            >
              {detailed ? `Enquire about ${brand.name}` : `Explore ${brand.name}`}
              <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
