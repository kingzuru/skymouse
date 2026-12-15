export type ProjectEntry = {
  slug: string;
  title: string;
  sector:
    | 'Research and higher education'
    | 'Property and real estate'
    | 'Corporate governance'
    | 'Small business operations'
    | 'Local government'
    | 'Public enterprise governance and performance';
  summary: string;
  contribution: string[];
  intervention: string;
  deliveryType: string;
  outcome: string;
  outcomeLabel?: string;
  stage?: 'In development' | 'Design stage';
  screenshot?: {
    filename: string;
    width: number;
    alt: string;
  };
};

export const projects: ProjectEntry[] = [
  {
    slug: 'ramdda-platform',
    title: 'RAMDDA Platform',
    screenshot: {
      filename: 'ramdda',
      width: 960,
      alt: 'RAMDDA’s public homepage showing its academic mobility programme and scholarship links.',
    },
    sector: 'Research and higher education',
    summary:
      'A digital platform for programme information, research opportunities and application support across a pan-African academic mobility programme.',
    contribution: [
      'Digital platform design and development',
      'Opportunity and programme content presentation',
      'Application-supporting web experiences',
      'Ongoing platform enhancement and support',
    ],
    intervention:
      'Communicate opportunities, connect participating institutions and support academic mobility and research collaboration across the programme.',
    deliveryType: 'Digital platform development and support',
    outcome:
      'The platform provides a credible digital home for a pan-African research initiative and makes programme information and opportunities easier to discover and manage.',
  },
  {
    slug: 'br-properties-digital-platform',
    title: 'BR Properties Digital Platform',
    screenshot: {
      filename: 'br-properties',
      width: 960,
      alt: 'BR Properties’ public homepage with commercial real estate, portfolio and enquiry links.',
    },
    sector: 'Property and real estate',
    summary:
      'A corporate website and content management system for property listings, services and opportunities.',
    contribution: [
      'Corporate website architecture and development',
      'Headless content-management implementation',
      'Property and portfolio content structures',
      'Leadership, services, insights and downloads',
      'Responsive user experience',
      'Hosting and managed infrastructure support',
    ],
    intervention:
      'Present the organisation, its services and its property portfolio in a clear, maintainable digital format.',
    deliveryType: 'Corporate website and managed infrastructure',
    outcome:
      'The platform gives the organisation a maintainable digital presence capable of supporting corporate communication, portfolio visibility and content ownership.',
  },
  {
    slug: 'konvox-governance-platform',
    title: 'Konvox Governance Platform',
    screenshot: {
      filename: 'konvox-demo',
      width: 704,
      alt: 'Konvox product tour showing the published board pack for a fictional Audit and Risk Committee meeting.',
    },
    sector: 'Corporate governance',
    summary:
      'A board and committee platform for meeting packs, controlled document access, voting and action tracking.',
    contribution: [
      'Product strategy and system architecture',
      'Board, committee, meeting and agenda workflows',
      'Secure document access and annotations',
      'Role-based permissions',
      'Voting and governance records',
      'Continuous product development',
    ],
    intervention:
      'Move governance activity away from fragmented email and file-sharing practices toward a structured institutional system of record.',
    deliveryType: 'Owned product development',
    outcome:
      'Konvox gives institutions a governed workspace for boards and committees and a clearer basis for accountability.',
  },
  {
    slug: 'kwikslip-business-management',
    title: 'Kwikslip Business Management',
    stage: 'In development',
    sector: 'Small business operations',
    summary:
      'A Skymouse product for helping Botswana small businesses quote, invoice and follow up on payments in one place.',
    contribution: [
      'Product design for Botswana small businesses',
      'Customer, quotation and invoicing workflows',
      'Receipts, statements and outstanding balances',
    ],
    intervention:
      'Bring basic billing and payment follow-up into one workflow for teams that currently manage them across several tools.',
    deliveryType: 'Owned product development',
    outcomeLabel: 'Current stage',
    outcome:
      'Skymouse is developing the core business workflows around managing customers, issuing documents and tracking payment.',
  },
  {
    slug: 'municipal-revenue-and-billing-support',
    title: 'Municipal Revenue and Billing Support',
    sector: 'Local government',
    summary:
      'Billing recovery, reporting and database support built around an existing municipal accounting system.',
    contribution: [
      'SQL Server procedure analysis and remediation',
      'Billing-batch recovery and generation',
      'Distribution-account validation',
      'Management and ward-level reporting',
      'Legacy-system integration support',
      'Operational troubleshooting and continuity',
    ],
    intervention:
      'Support the recovery and continuation of important revenue processes without forcing the institution to abandon a useful accounting platform.',
    deliveryType: 'Operational support and database remediation',
    outcome:
      'The work supports the recovery and continuation of important revenue processes while preserving existing system value.',
  },
  {
    slug: 'institutional-performance-platform',
    title: 'Institutional Performance Platform',
    stage: 'Design stage',
    sector: 'Public enterprise governance and performance',
    summary:
      'System design for an enterprise platform that brings governance workflows, performance monitoring and reporting together.',
    contribution: [
      'Project mobilisation and inception planning',
      'Governance and delivery framework design',
      'Solution architecture and implementation planning',
      'Requirements and lifecycle definition',
      'Enterprise platform development direction',
    ],
    intervention:
      'Create a platform approach for governance, performance monitoring, reporting and institutional oversight.',
    deliveryType: 'Platform strategy and implementation planning',
    outcomeLabel: 'Current stage',
    outcome:
      'The engagement is in system design. Work to date has focused on requirements, governance and performance workflows, and the proposed architecture.'
  },
];

export const featuredProjects = projects.slice(0, 3);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
