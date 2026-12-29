export type ProductEntry = {
  slug: string;
  name: string;
  category: string;
  logo: { src: string; width: number; height: number };
  summary: string;
  description: string;
  website?: string;
  domain?: string;
  capabilities: readonly string[];
};

export const products: ProductEntry[] = [
  {
    slug: 'konvox',
    name: 'Konvox',
    logo: { src: '/images/products/konvox-logo.svg', width: 1758, height: 525 },
    category: 'Digital Boards',
    summary: 'Enterprise board management and digital governance.',
    description: 'Konvox gives directors and company secretaries one place to prepare meetings, review board packs, record decisions and track follow-up.',
    website: 'https://konvox.co.bw/',
    domain: 'konvox.co.bw',
    capabilities: [
      'Prepare agendas, board packs and meetings.',
      'Give directors controlled access to papers and annotations.',
      'Record resolutions, votes and actions in the governance record.',
    ],
  },
  {
    slug: 'shha-revenue',
    name: 'SHHA Revenue Management & Intelligence',
    logo: { src: '/images/products/shha-rms-logo.svg', width: 1800, height: 560 },
    category: 'Council Revenue Management',
    summary: 'Service Levy management, debtor intelligence and reporting for local authorities.',
    description: 'A specialised revenue solution for Self-Help Housing Agency (SHHA) operations. The Service Levy application helps council revenue teams monitor accounts, review arrears and generate reports while supporting continuity with their existing accounting environment.',
    capabilities: [
      'Manage Service Levy account information, debtor registers and statements.',
      'Identify outstanding balances, defaulters and revenue recovery opportunities.',
      'Support reporting, collections analysis and ward-level operational visibility.',
      'Work with established SQL Server accounting data and integration workflows.',
    ],
  },
  {
    slug: 'kwikslip',
    name: 'Kwikslip',
    logo: { src: '/images/products/kwikslip-logo.webp', width: 160, height: 160 },
    category: 'Business Management',
    summary: 'Helping small businesses operate, grow and get paid.',
    description: 'Skymouse is building Kwikslip for small businesses that need a straightforward way to manage customers, send quotes and invoices, and track what they are owed.',
    website: 'https://kwikslip.com/',
    domain: 'kwikslip.com',
    capabilities: [
      'Keep customer and billing records together.',
      'Create quotations, invoices, receipts and statements.',
      'Track outstanding balances and follow up on payments.',
    ],
  },
];
