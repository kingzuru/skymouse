export const siteConfig = {
  name: 'Skymouse Holding (Pty) Ltd',
  shortName: 'Skymouse',
  url: 'https://www.skymouse.co.bw',
  linkedin: 'https://www.linkedin.com/company/skymouse/',
  locale: 'en_BW',
  description:
    'Skymouse is a Botswana-owned technology company building digital products, enterprise solutions and technology-enabled businesses.',
  footerStatement: 'Built in Botswana. Thinking beyond borders.',
  email: 'info@skymouse.co.bw',
  phone: '+267 7223 3189',
  location: 'Gaborone, Botswana',
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/solutions', label: 'Services' },
  { href: '/projects', label: 'Our Work' },
  { href: '/opportunities', label: 'Opportunities' },
  { href: '/contact', label: 'Contact' },
];

export const contactLinks = {
  email: 'mailto:' + siteConfig.email,
  businessEnquiry: 'mailto:' + siteConfig.email + '?subject=Business%20enquiry',
  konvoxDemo: 'https://konvox.co.bw/#book-demo',
  konvoxEnquiry: 'mailto:' + siteConfig.email + '?subject=Konvox%20demo%20enquiry',
  kwikslipEnquiry: 'mailto:' + siteConfig.email + '?subject=Kwikslip%20enquiry',
  partnership: 'mailto:' + siteConfig.email + '?subject=Partnership%20enquiry',
  phone: 'tel:+26772233189',
};

export const enquiryTopics = {
  project: 'Business or Technology Project',
  assessment: 'AI Readiness & Business Transformation Assessment',
  konvox: 'Konvox Digital Boards',
  shha: 'SHHA Revenue Management & Intelligence',
  kwikslip: 'Kwikslip',
  mousecloud: 'MouseCloud — Cloud & Infrastructure',
  mousewatch: 'MouseWatch — Infrastructure Monitoring',
  mousedb: 'MouseDB — Managed Database Service',
  mousevault: 'MouseVault — Backup & Data Protection',
  mousestorage: 'MouseStorage — Object & File Storage',
  mousedeploy: 'MouseDeploy — DevOps & Automation',
  mouseai: 'MouseAI — Private AI Infrastructure',
  partnership: 'Business Partnership',
  other: 'Other Enquiry',
} as const;

export const assessmentEnquiryPath = '/contact?topic=assessment#enquiry';
export const advisoryPath = '/solutions#ai-advisory';
export const infrastructurePath = '/solutions#managed-infrastructure';
export const infrastructureEnquiryPath = (topic: Extract<keyof typeof enquiryTopics, `mouse${string}`>) =>
  `/contact?topic=${topic}#enquiry`;

export const shhaEnquiryPath = '/contact?topic=shha#enquiry';
