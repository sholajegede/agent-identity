import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gitConfig } from '@/lib/shared';

const questions = [
  {
    question: 'Who is acting?',
    answer: 'The agent has its own identity in each tenant, separate from any user.',
  },
  {
    question: 'Who is it acting for?',
    answer: 'The user travels as a separate token, tied to the agent by a signed delegation.',
  },
  {
    question: 'What may it do right now?',
    answer: 'Plain code checks scopes, tenant and delegation before every tool call.',
  },
  {
    question: 'What did it do?',
    answer: 'Every action records the agent, the tenant, the run and the person behind it.',
  },
];

const modes = [
  {
    name: 'In-app assistant',
    credentials: "The user's token",
    detail: 'Runs inside a session and does what the user may do, narrowed to its tools.',
  },
  {
    name: 'Background agent',
    credentials: 'Its own identity',
    detail: 'Runs with no user present, on what its identity is granted in one tenant.',
  },
  {
    name: 'Agent acting for a user',
    credentials: 'Its own identity, the user token, a delegation',
    detail: 'Does only what the user, the agent and the delegation all allow.',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-24">
      <section className="pt-20 pb-16 md:pt-28">
        <p className="mb-5 text-sm font-medium text-fd-primary">Agent identity</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          Give every AI agent its own identity and access.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-fd-muted-foreground text-pretty">
          A working guide, an open-source package and a benchmark for agent identity, built in the
          open with Kinde as the implementation. Every access decision runs in plain code. The
          model can only ask.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/guide/1"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Read chapter 1
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
            className="inline-flex items-center rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            View on GitHub
          </a>
        </div>
      </section>

      <section aria-labelledby="questions" className="border-t py-16">
        <h2 id="questions" className="text-2xl font-semibold tracking-tight">
          Four questions an agent needs identity to answer
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-fd-border sm:grid-cols-2">
          {questions.map((item, i) => (
            <li key={item.question} className="bg-fd-background p-6">
              <span className="font-mono text-xs text-fd-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-semibold">{item.question}</h3>
              <p className="mt-2 text-sm text-fd-muted-foreground">{item.answer}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="modes" className="border-t py-16">
        <h2 id="modes" className="text-2xl font-semibold tracking-tight">
          Three modes, three sets of credentials
        </h2>
        <p className="mt-3 max-w-2xl text-fd-muted-foreground">
          Every agent runs in one of three modes. The mode decides which credentials it holds.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {modes.map((mode) => (
            <article key={mode.name} className="rounded-xl border bg-fd-card p-6">
              <h3 className="font-semibold">{mode.name}</h3>
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
                Holds
              </p>
              <p className="mt-1 text-sm">{mode.credentials}</p>
              <p className="mt-4 text-sm text-fd-muted-foreground">{mode.detail}</p>
            </article>
          ))}
        </div>
        <Link
          href="/guide/1"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
        >
          How the three modes work
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </section>

      <section aria-labelledby="research" className="border-t pt-16">
        <div className="flex flex-col gap-6 rounded-xl border bg-fd-card p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="research" className="text-xl font-semibold tracking-tight">
              Building agents that call real APIs?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-fd-muted-foreground">
              I&apos;m talking to developers about how they handle agent identity today. A
              30-minute call shapes what the guide covers next.
            </p>
          </div>
          <Link
            href="/research"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            Join the research
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
