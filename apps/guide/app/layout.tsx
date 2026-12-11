import type { Metadata, Viewport } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { appName, author, guideTitle, siteUrl, withBasePath } from '@/lib/shared';
import './global.css';

const description =
  'How to give AI agents their own identity and access: who is acting, who it acts for, what it may do right now, and what it did. Working code on Kinde.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `AI Agent Identity and Access · ${author.name}`,
    template: `%s · ${author.name}`,
  },
  description,
  authors: [author],
  alternates: {
    types: { 'text/plain': `${siteUrl}/llms.txt` },
  },
  openGraph: {
    type: 'website',
    siteName: guideTitle,
    url: siteUrl,
    title: appName,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@wani_shola',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <RootProvider search={{ options: { api: withBasePath('/api/search') } }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
