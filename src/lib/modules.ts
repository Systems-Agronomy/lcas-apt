import { getCollection, type CollectionEntry } from 'astro:content';
import { MODULE_CATEGORIES } from '@/config';
import type { SidebarGroup } from '@/layouts/DocsLayout.astro';

export async function getModules() {
  return (await getCollection('modules')).sort((a, b) => a.data.order - b.data.order);
}

export function moduleSidebar(modules: CollectionEntry<'modules'>[]): SidebarGroup[] {
  return MODULE_CATEGORIES.map((cat) => ({
    label: cat.label,
    links: modules
      .filter((m) => m.data.category === cat.id)
      .map((m) => ({ label: m.data.title, href: `/modules/${m.id}/`, prefix: String(m.data.order).padStart(2, '0') })),
  }));
}

/** Modules in reading order (category order, then number) for prev/next links. */
export function readingOrder(modules: CollectionEntry<'modules'>[]) {
  return MODULE_CATEGORIES.flatMap((cat) => modules.filter((m) => m.data.category === cat.id));
}
