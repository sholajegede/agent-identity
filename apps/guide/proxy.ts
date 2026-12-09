import { NextResponse, type NextRequest } from 'next/server';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { docsRoute } from '@/lib/shared';

const { rewrite: rewriteGuide } = rewritePath(
  `${docsRoute}{/*path}`,
  `/llms.mdx${docsRoute}{/*path}.md`,
);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const target =
    isMarkdownPreferred(request) && !/\.(md|txt)$/.test(pathname) && rewriteGuide(pathname);

  if (!target) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.rewrite(url, { headers: { Vary: 'Accept' } });
}

export const config = {
  matcher: ['/guide', '/guide/:path*'],
};
