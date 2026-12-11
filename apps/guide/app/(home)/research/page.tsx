import type { Metadata } from 'next';
import { CalEmbed } from '@/components/cal-embed';
import { SectionHead } from '@/components/section-head';
import { TallyEmbed } from '@/components/tally-embed';
import { research, siteUrl } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Agent identity developer research',
  description:
    'Developer research on AI agent identity: a 30-minute interview about how you give agents identity and access today.',
  alternates: { canonical: `${siteUrl}/research` },
};

const topics = [
  'Where in your code an agent gets permission to call a tool',
  'How you scope credentials for GitHub, Google, Slack and other services',
  'What happens when you revoke an agent or a user in the middle of a task',
  'Whether you can trace one action back to the person who started it',
];

const promises = [
  'I only record the call if you say yes at the start.',
  'My notes are anonymised, so you show up as a number, not a name.',
  'I only quote you if you say yes in writing.',
];

export default function ResearchPage() {
  const { tallyFormId, calLink } = research;

  return (
    <main className="mx-auto w-full max-w-[1040px] px-5 pb-28 sm:px-8">
      <section className="grid gap-10 pt-16 pb-14 md:grid-cols-[1.25fr_1fr] md:gap-16 md:pt-24 md:pb-20">
        <div>
          <p className="flex items-center gap-3 text-[13px] font-medium text-ink">
            Research
            <span aria-hidden className="h-3.5 w-px bg-line" />
            <span className="text-soft">Interviews are open</span>
          </p>
          <h1 className="display mt-6 text-[40px] text-ink sm:text-[52px] md:text-[56px]">
            How do your agents get access today?
          </h1>
        </div>
        <p className="self-end text-[18px] leading-[30px] text-soft md:pb-1">
          <span className="text-ink">I&apos;m talking to developers who build agents that call real APIs.</span>{' '}
          What you tell me goes into the guide and into a public report on how teams handle agent identity.
        </p>
      </section>

      <section aria-labelledby="sign-up" className="pb-24">
        <SectionHead
          id="sign-up"
          label="Step one"
          title="Tell me about your agents."
          lead="It takes about two minutes, and it means we can skip the basics and start from what you're building."
        />
        <div className="mt-10 grid gap-3 md:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-3">
            <article className="rounded-[28px] bg-well p-6 md:p-7">
              <h3 className="heading text-[20px] text-ink">What we&apos;ll talk about</h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-6 text-soft">
                {topics.map((topic) => (
                  <li key={topic} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-[28px] bg-well p-6 md:p-7">
              <h3 className="heading text-[20px] text-ink">How I handle what you share</h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-6 text-soft">
                {promises.map((promise) => (
                  <li key={promise} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                    {promise}
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <div className="rounded-[28px] bg-well p-3">
            <div className="h-full rounded-2xl border border-line bg-panel px-5 py-4">
              {tallyFormId ? (
                <TallyEmbed formId={tallyFormId} title="Agent identity research sign-up" />
              ) : (
                <p className="py-10 text-center text-sm text-soft">The sign-up form opens soon.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="book">
        <SectionHead
          id="book"
          label="Step two"
          title="Pick a time for a 30-minute call."
          lead="The call runs on Google Meet. Bring the code or the dashboard you'd show a teammate."
        />
        <div className="mt-10 rounded-[28px] bg-well p-3">
          <div className="overflow-hidden rounded-2xl border border-line bg-panel">
            {calLink ? (
              <CalEmbed calLink={calLink} />
            ) : (
              <p className="py-10 text-center text-sm text-soft">Booking opens soon.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
