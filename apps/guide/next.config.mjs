import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  basePath: '/agent-identity',
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/agent-identity',
        basePath: false,
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/guide.md',
        destination: '/llms.mdx/guide.md',
      },
      {
        source: '/guide/:path*.md',
        destination: '/llms.mdx/guide/:path*.md',
      },
      {
        source: '/guide/:path*.txt',
        destination: '/llms.mdx/guide/:path*.txt',
      },
    ];
  },
};

export default withMDX(config);
