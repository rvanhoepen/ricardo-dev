import { defineHastPlugin } from 'satteri';

import { externalRel, isExternal } from '../lib/links';

/** Opens external links in Markdown and MDX content in a new tab (see AGENTS.md). */
export const hastExternalLinks = defineHastPlugin({
  name: 'hast-external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const { href, rel } = node.properties;
      if (typeof href !== 'string' || !isExternal(href)) return;
      const existing = Array.isArray(rel) ? rel.map(String) : [];
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', externalRel(existing));
    },
  },
});
