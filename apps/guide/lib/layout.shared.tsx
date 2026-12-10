import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <svg aria-hidden viewBox="0 0 16 16" className="size-4">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2.25" fill="currentColor" />
          </svg>
          {appName}
        </span>
      ),
      url: '/',
    },
    links: [
      { text: 'Guide', url: '/guide', active: 'nested-url' },
      { text: 'Research', url: '/research' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
