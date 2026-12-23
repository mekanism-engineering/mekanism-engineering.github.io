// One navigation for the whole site: a band and the pages of the same family at the top (src/components/PageTitle.astro),
// no side menu. A machine page (src/lib/item-page.mjs) has no "On this page" either.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { PAGES } from './data/items.mjs';

const slug = (href: string) => href.slice(import.meta.env.BASE_URL.replace(/\/$/, '').length).replace(/^\/(fr\/)?|\/$/g, '');

export const onRequest = defineRouteMiddleware(context => {
  const route = context.locals.starlightRoute, p = route.pagination;
  route.hasSidebar = false;
  if (route.entry.data.machine || (route.toc && route.toc.items.length < 2)) route.toc = undefined;
  const guide = (s: string) => PAGES.some(([, x]) => x === s && x !== 'changelog');
  // "previous" and "next" stay among the guides and the reference pages
  for (const k of ['prev', 'next'] as const) if (p[k] && !(guide(route.id.replace(/^fr\//, '')) && guide(slug(p[k]!.href)))) p[k] = undefined;
});
