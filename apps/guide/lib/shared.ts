import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Agent Identity';
export const guideTitle = "The Developer's Guide to AI Agent Identity";
export const siteOrigin = 'https://sholajegede.com';
export const basePath = '/agent-identity';
export const siteUrl = `${siteOrigin}${basePath}`;
export const docsRoute = '/guide';
export const docsImageRoute = '/og/guide';
export const author = { name: 'Shola Jegede', url: siteOrigin };

export const gitConfig = {
  user: 'sholajegede',
  repo: 'agent-identity',
  branch: 'main',
  contentDir: 'apps/guide/content/guide',
};

export const research = {
  tallyFormId: process.env.NEXT_PUBLIC_TALLY_FORM_ID ?? 'layGMN',
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? 'sholajegede/agent-identity-research',
};

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
