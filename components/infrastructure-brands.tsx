import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { infrastructureEnquiryPath } from '@/lib/site';

const brands = [
  {
    slug: 'mousecloud',
    name: 'MouseCloud',
    logo: '/images/products/mousecloud-logo.webp',
    width: 1200,
    height: 280,
    featured: true,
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
    width: 1160,
    height: 342,
    featured: true,
    description: 'Infrastructure monitoring to help identify availability issues and expiring SSL certificates.',
    capabilities: [
      'Website and service availability monitoring',
      'SSL certificate expiry monitoring',
      'Email and Telegram alert notifications',
    ],
  },
  {
    slug: 'mousedb',
    name: 'MouseDB',
    logo: '/images/products/mousedb-logo.webp',
    width: 1194,
    height: 310,
    featured: false,
    description: 'Managed database services scoped around application data, reliability and operational needs.',
    capabilities: [
      'Database hosting and configuration',
      'Capacity and performance planning',
      'Backup and recovery requirements',
    ],
  },
  {
    slug: 'mousevault',
    name: 'MouseVault',
    logo: '/images/products/mousevault-logo.webp',
    width: 1190,
    height: 319,
    featured: false,
    description: 'Backup and data protection solutions designed around the value of your information and recovery requirements.',
    capabilities: [
      'Backup strategy and retention planning',
      'Protected copies of critical data',
      'Recovery procedures and restore testing',
    ],
  },
  {
    slug: 'mousestorage',
    name: 'MouseStorage',
    logo: '/images/products/mousestorage-logo.webp',
    width: 1244,
    height: 301,
    featured: false,
    description: 'Object and file storage solutions for applications, documents and digital assets.',
    capabilities: [
      'Object and file storage design',
      'Access controls and data organisation',
      'Storage integration and lifecycle planning',
    ],
  },
  {
    slug: 'mousedeploy',
    name: 'MouseDeploy',
    logo: '/images/products/mousedeploy-logo.webp',
    width: 1257,
    height: 326,
    featured: false,
    description: 'DevOps and automation solutions to make application delivery more repeatable and manageable.',
    capabilities: [
      'Build and deployment pipelines',
      'Container and environment configuration',
      'Release verification and rollback planning',
    ],
  },
  {
    slug: 'mouseai',
    name: 'MouseAI',
    logo: '/images/products/mouseai-logo.webp',
    width: 1209,
    height: 335,
    featured: false,
    description: 'Private AI infrastructure planning for organisations with sensitive data and defined governance needs.',
    capabilities: [
      'Private model hosting and infrastructure assessment',
      'Data access and security requirements',
      'Integration and operational planning',
    ],
  },
] as const;

export function InfrastructureBrands({ detailed = false }: { detailed?: boolean }) {
  const visibleBrands = detailed ? brands : brands.filter((brand) => brand.featured);

  return (
    <div className="mt-7 grid gap-5 md:grid-cols-2">
      {visibleBrands.map((brand) => (
        <article
          key={brand.slug}
          id={detailed ? brand.slug : undefined}
          className="flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7"
          aria-label={brand.name}
        >
          <h3 className="w-full max-w-[24rem]">
            <Image
              src={brand.logo}
              width={brand.width}
              height={brand.height}
              alt={brand.name}
              className="h-20 w-full object-contain object-left sm:h-24"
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
