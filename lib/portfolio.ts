export type ProjectEntry = {
  slug: string;
  title: string;
  sector:
    | 'Research and Higher Education'
    | 'Property and Real Estate'
    | 'Corporate Governance'
    | 'Small Business Operations'
    | 'Local Government'
    | 'Public Enterprise Governance and Performance';
  summary: string;
  contribution: string[];
  intervention: string;
  deliveryType: string;
  outcome: string;
  outcomeLabel?: string;
  stage?: 'In Development' | 'Design Stage';
  workflow?: { steps: string[]; caption: string };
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
    sector: 'Research and Higher Education',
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
    deliveryType: 'Digital Platform Development and Support',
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
    sector: 'Property and Real Estate',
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
    deliveryType: 'Corporate Website and Managed Infrastructure',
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
    sector: 'Corporate Governance',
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
    deliveryType: 'Owned Product Development',
    outcome:
      'Konvox gives institutions a governed workspace for boards and committees and a clearer basis for accountability.',
  },
  {
    slug: 'municipal-revenue-and-billing-support',
    title: 'Council Revenue Management & Billing Support',
    workflow: { steps: ['Billing & Accounts', 'Debtor Intelligence', 'Revenue Reporting'], caption: 'SHHA Revenue Workflow' },
    sector: 'Local Government',
    summary:
      'SHHA revenue management, billing continuity, debtor intelligence and reporting for council and local authority operations.',
    contribution: [
      'Service Levy management through the dedicated desktop application',
      'Revenue process support for SHHA Turnkey Housing and Building Materials Loan programmes',
      'Microsoft Dynamics GP integration and SQL Server procedure remediation',
      'Billing-batch recovery and generation',
      'Distribution-account validation',
      'Dedicated reporting for debtor registers, collections, arrears, recovery and ward-level performance',
      'Statistical reporting and operational visibility',
      'Operational troubleshooting and continuity',
    ],
    intervention:
      'Support council revenue teams with recovery and continuity of essential SHHA billing and reporting processes. The engagement protects existing investment in Microsoft Dynamics GP while introducing dedicated revenue management and reporting capabilities. The current desktop application focuses on Service Levy; support for Turnkey Housing, Building Materials Loan and other revenue programmes forms part of the wider engagement.',
    deliveryType: 'Operational Support and Database Remediation',
    outcome:
      'The work supports continued billing operations, clearer debtor and collection visibility, and reporting for revenue management and recovery, while preserving the value of the existing accounting environment.',
  },
  {
    slug: 'kwikslip-business-management',
    workflow: { steps: ['Customers', 'Quotes & Invoices', 'Payment Tracking'], caption: 'Business Management Workflow' },
    title: 'Kwikslip Business Management',
    stage: 'In Development',
    sector: 'Small Business Operations',
    summary:
      'A Skymouse product for helping Botswana small businesses quote, invoice and follow up on payments in one place.',
    contribution: [
      'Product design for Botswana small businesses',
      'Customer, quotation and invoicing workflows',
      'Receipts, statements and outstanding balances',
    ],
    intervention:
      'Bring basic billing and payment follow-up into one workflow for teams that currently manage them across several tools.',
    deliveryType: 'Owned Product Development',
    outcomeLabel: 'Current Stage',
    outcome:
      'Skymouse is developing the core business workflows around managing customers, issuing documents and tracking payment.',
  },
  {
    slug: 'institutional-performance-platform',
    workflow: { steps: ['Governance Workflows', 'Performance Monitoring', 'Oversight & Reporting'], caption: 'Platform Design Concept' },
    title: 'Institutional Performance Platform',
    stage: 'Design Stage',
    sector: 'Public Enterprise Governance and Performance',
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
    deliveryType: 'Platform Strategy and Implementation Planning',
    outcomeLabel: 'Current Stage',
    outcome:
      'The engagement is in system design. Work to date has focused on requirements, governance and performance workflows, and the proposed architecture.'
  },
];

export const featuredProjects = [...projects.slice(0, 3), projects.find(project => project.slug === 'municipal-revenue-and-billing-support')!];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
