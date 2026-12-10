import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { author, gitConfig } from '@/lib/shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      <footer className="mt-auto border-t border-line">
        <div className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-[13px] text-soft sm:px-8">
          <p>
            Written and built by{' '}
            <a href={author.url} className="text-ink hover:underline hover:underline-offset-4">
              {author.name}
            </a>
          </p>
          <a
            href={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/main/LICENSE`}
            className="hover:text-ink"
          >
            Code under the MIT license
          </a>
        </div>
      </footer>
    </HomeLayout>
  );
}
