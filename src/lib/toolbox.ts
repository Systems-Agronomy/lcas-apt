import { getCollection } from 'astro:content';
import type { SidebarGroup } from '@/layouts/DocsLayout.astro';

export async function getSteps() {
  return (await getCollection('toolbox')).sort((a, b) => a.data.step - b.data.step);
}

/** Worked examples rendered from R Markdown (static HTML in public/reports). */
export const EXAMPLES = [
  {
    slug: 'sample-cleaning-workflow',
    title: 'Sample cleaning workflow',
    summary: 'A worked R Markdown example of the full cleaning pipeline on anonymized India data.',
    report: '/reports/sample-cleaning-workflow.html',
    icon: 'workflow',
  },
  {
    slug: 'sample-report',
    title: 'Sample LCAS report',
    summary: 'The automated report generated for the India rice surveys of 2017 and 2018.',
    report: '/reports/lcas-sample-report.html',
    icon: 'file-chart-column',
  },
];

export async function toolboxSidebar(): Promise<SidebarGroup[]> {
  const steps = await getSteps();
  return [
    { label: 'Workflow', links: steps.map((s) => ({ label: s.data.title, href: `/toolbox/${s.id}/`, prefix: String(s.data.step).padStart(2, '0') })) },
    { label: 'Worked examples', links: EXAMPLES.map((e) => ({ label: e.title, href: `/toolbox/${e.slug}/` })) },
  ];
}
