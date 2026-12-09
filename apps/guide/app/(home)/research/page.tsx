import type { Metadata } from 'next';
import { CalEmbed } from '@/components/cal-embed';
import { TallyEmbed } from '@/components/tally-embed';
import { research, siteUrl } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Research',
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

export default function ResearchPage() {
  const { tallyFormId, calLink } = research;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 pt-20 pb-24 md:pt-28">
      <p className="mb-5 text-sm font-medium text-fd-primary">Research</p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
        How do you give AI agents identity and access today?
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-fd-muted-foreground text-pretty">
        I&apos;m interviewing developers who build agents that call real APIs. What you tell me
        shapes the guide, the package and a public report on how teams handle agent identity.
      </p>

      <div className="mt-14 grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
        <section aria-labelledby="topics">
          <h2 id="topics" className="text-lg font-semibold">
            What we&apos;ll talk about
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-fd-muted-foreground">
            {topics.map((topic) => (
              <li key={topic} className="flex gap-3">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fd-primary" />
                {topic}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-lg font-semibold">How I handle what you share</h2>
          <ul className="mt-4 space-y-3 text-sm text-fd-muted-foreground">
            <li>I record a call only if you say yes at the start.</li>
            <li>Notes are anonymised. You appear as a number, not a name.</li>
            <li>I quote you only with your written OK.</li>
          </ul>
        </section>

        <section aria-labelledby="sign-up" className="rounded-xl border bg-fd-card p-6">
          <h2 id="sign-up" className="text-lg font-semibold">
            Tell me about your agents
          </h2>
          <p className="mt-2 text-sm text-fd-muted-foreground">
            Two minutes of questions, so the call can start from what you&apos;re building.
          </p>
          <div className="mt-6">
            {tallyFormId ? (
              <TallyEmbed formId={tallyFormId} title="Agent identity research sign-up" />
            ) : (
              <p className="rounded-lg border border-dashed p-6 text-sm text-fd-muted-foreground">
                The sign-up form opens soon.
              </p>
            )}
          </div>
        </section>
      </div>

      <section aria-labelledby="book" className="mt-16 border-t pt-16">
        <h2 id="book" className="text-2xl font-semibold tracking-tight">
          Book a 30-minute call
        </h2>
        <p className="mt-2 text-fd-muted-foreground">
          Pick a time that suits you. The call runs on Google Meet.
        </p>
        <div className="mt-8 overflow-hidden rounded-xl border">
          {calLink ? (
            <CalEmbed calLink={calLink} />
          ) : (
            <p className="p-6 text-sm text-fd-muted-foreground">Booking opens soon.</p>
          )}
        </div>
      </section>
    </main>
  );
}
