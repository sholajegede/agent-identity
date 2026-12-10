import Link from 'next/link';
import type { ReactNode } from 'react';

export function SectionHead({
  id,
  label,
  title,
  lead,
  link,
}: {
  id: string;
  label?: string;
  title: string;
  lead?: ReactNode;
  link?: { href: string; text: string };
}) {
  return (
    <header className="relative border-t border-line pt-6">
      <span aria-hidden className="absolute -top-px left-0 h-px w-6 bg-ink" />
      {label ? <p className="mb-3 text-[13px] font-medium text-soft">{label}</p> : null}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id={id} className="heading max-w-2xl text-[30px] text-ink sm:text-[34px]">
          {title}
        </h2>
        {link ? (
          <Link
            href={link.href}
            className="text-sm font-medium tracking-[-0.01em] text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            {link.text}
          </Link>
        ) : null}
      </div>
      {lead ? <p className="mt-3 max-w-xl text-[17px] leading-7 text-soft">{lead}</p> : null}
    </header>
  );
}
