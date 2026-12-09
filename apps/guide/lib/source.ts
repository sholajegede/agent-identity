import { llms, loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { docsRoute, siteUrl } from './shared';

const guide = defineDocs({
  dir: 'content/guide',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: docsRoute,
  source: guide.toFumadocsSource(),
});

export const guideLlms = llms(source, {
  renderUrl: (node) => `${siteUrl}${node.url}`,
  renderPage: async (page) => `# ${page.data.title} (${siteUrl}${page.url})

${await page.data.getText('processed')}`,
});
