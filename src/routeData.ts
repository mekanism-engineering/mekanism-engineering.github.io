// A machine page is laid out as the 2.0 block page (src/lib/rehype-block.mjs): no side menu and no "On this page" there.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(context => {
  const route = context.locals.starlightRoute;
  if (route.entry.data.machine) { route.hasSidebar = false; route.toc = undefined; }
});
