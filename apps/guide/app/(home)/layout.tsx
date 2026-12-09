import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { author } from '@/lib/shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      <footer className="mt-auto border-t">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-fd-muted-foreground">
          <p>
            By{' '}
            <a href={author.url} className="font-medium text-fd-foreground hover:underline">
              {author.name}
            </a>
          </p>
          <p>Code under the MIT license</p>
        </div>
      </footer>
    </HomeLayout>
  );
}
