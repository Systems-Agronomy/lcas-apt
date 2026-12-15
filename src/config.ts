/**
 * Site-wide settings. Edit this file to change contact details,
 * social links, headline stats and navigation.
 */
export const SITE = {
  name: 'LCAS-APT',
  title: 'Landscape Crop Assessment Survey',
  tagline: 'From farm-level data to landscape-scale decisions',
  description:
    'The Landscape Crop Assessment Survey (LCAS) is an open survey system for cost-effective, landscape-scale data on smallholder crop production in South Asia.',
  // TODO: confirm the public contact address (the old homepage had a placeholder).
  email: 'ajm9@cornell.edu',
  github: 'https://github.com/Systems-Agronomy',
  githubRepo: 'https://github.com/Systems-Agronomy/lcas-apt',
  twitter: 'https://twitter.com/CSISAProject',
  twitterHandle: '@CSISAProject',
  // Google Analytics 4 measurement ID. Set to '' to disable.
  gaId: 'G-ZD7RXZY0W8',
};

export const STATS = [
  { value: '50,000+', label: 'Data points recorded' },
  { value: '25,012', label: 'Publicly available records' },
  { value: '45 min', label: 'Max. household interview' },
  { value: '18', label: 'Survey modules' },
];

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'Overview', href: '/about/' },
      { label: 'People', href: '/about/people/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  { label: 'Survey Modules', href: '/modules/' },
  { label: 'Datasets', href: '/datasets/' },
  { label: 'Toolbox', href: '/toolbox/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Publications', href: '/publications/' },
];

/** Module categories, in display order. `id` is used in module frontmatter. */
export const MODULE_CATEGORIES = [
  { id: 'setup', label: 'Survey setup', description: 'Form conventions, survey metadata and location.' },
  { id: 'household', label: 'Farm & household', description: 'Who farms, on what land, and with what resources.' },
  { id: 'management', label: 'Crop management', description: 'Establishment, nutrients, water, weeds and pests.' },
  { id: 'outcomes', label: 'Outcomes & environment', description: 'Yields, costs, constraints and emissions.' },
] as const;

export type ModuleCategory = (typeof MODULE_CATEGORIES)[number]['id'];

/** Question-type codes used throughout the module documentation. */
export const QUESTION_TYPES: Record<string, { label: string; description: string }> = {
  t: { label: 'Text', description: 'Free text typed by the enumerator.' },
  i: { label: 'Integer', description: 'A whole number.' },
  d: { label: 'Decimal', description: 'A decimal number.' },
  s: { label: 'Single select', description: 'One option from a list of choices.' },
  m: { label: 'Multi-select', description: 'Several options from a list of choices.' },
  da: { label: 'Date', description: 'A date picker.' },
  a: { label: 'Auto-filled', description: 'Filled or calculated from earlier answers.' },
  c: { label: 'Calculated', description: 'Calculated from earlier answers.' },
  n: { label: 'Note', description: 'A label shown to the enumerator, no input.' },
};
