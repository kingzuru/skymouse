export const products = [
  {
    slug: 'konvox',
    name: 'Konvox',
    logo: { src: '/images/products/konvox-logo.svg', width: 1758, height: 525 },
    category: 'Digital Boards',
    summary: 'Enterprise board management and digital governance.',
    description:
      'Konvox gives directors and company secretaries one place to prepare meetings, review board packs, record decisions and track follow-up.',
    website: 'https://konvox.co.bw/',
    domain: 'konvox.co.bw',
    capabilities: [
      'Prepare agendas, board packs and meetings.',
      'Give directors controlled access to papers and annotations.',
      'Record resolutions, votes and actions in the governance record.',
    ],
  },
  {
    slug: 'kwikslip',
    name: 'Kwikslip',
    logo: { src: '/images/products/kwikslip-logo.webp', width: 160, height: 160 },
    category: 'Business Management',
    summary: 'Helping small businesses operate, grow and get paid.',
    description:
      'Skymouse is building Kwikslip for small businesses that need a straightforward way to manage customers, send quotes and invoices, and track what they are owed.',
    website: 'https://kwikslip.com/',
    domain: 'kwikslip.com',
    capabilities: [
      'Keep customer and billing records together.',
      'Create quotations, invoices, receipts and statements.',
      'Track outstanding balances and follow up on payments.',
    ],
  },
] as const;
