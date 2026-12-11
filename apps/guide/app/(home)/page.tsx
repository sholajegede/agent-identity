import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AccessCheck } from '@/components/access-check';
import { SectionHead } from '@/components/section-head';
import { author, gitConfig, guideTitle, siteOrigin, siteUrl } from '@/lib/shared';

export const metadata: Metadata = {
  title: { absolute: `AI Agent Identity and Access · ${author.name}` },
  alternates: { canonical: siteUrl },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}#page`,
      url: siteUrl,
      name: 'AI Agent Identity and Access',
      about: 'Identity and access for AI agents',
      author: { '@id': `${siteOrigin}/#person` },
      isPartOf: { '@id': `${siteOrigin}/#website` },
      hasPart: { '@type': 'TechArticle', name: guideTitle, url: `${siteUrl}/guide` },
    },
  ],
};

const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

const modes = [
  {
    name: 'In-app assistant',
    when: 'Lives inside a signed-in session, like the chat panel in your app.',
    holds: [{ label: 'User token', tone: 'signal' }],
    may: 'What the user may do, narrowed to the tools you give it.',
  },
  {
    name: 'Background agent',
    when: 'Runs off a schedule or a queue while nobody is signed in.',
    holds: [{ label: 'Agent token', tone: 'ink' }],
    may: 'Whatever its own identity is allowed to do in that one tenant.',
  },
  {
    name: 'Agent acting for a user',
    when: 'A user starts a task, closes the tab, and the agent keeps going.',
    holds: [
      { label: 'Agent token', tone: 'ink' },
      { label: 'User token', tone: 'signal' },
      { label: 'Delegation', tone: 'signal' },
    ],
    may: 'Only what the user, the agent and the delegation all agree on.',
  },
] as const;

const parts = [
  {
    name: 'The guide',
    detail: 'Ten chapters, each one explaining an idea with a diagram, the Kinde code and the mistakes people make.',
    status: 'Chapter 1 published',
    href: '/guide',
  },
  {
    name: 'kinde-agent-identity',
    detail: 'One package for TypeScript and Python that does the checks this guide describes.',
    status: 'In development',
    href: repoUrl,
  },
  {
    name: 'agent-identity-bench',
    detail: 'Six agent-auth tasks with tests, which I run against different coding agents and models.',
    status: 'Tasks defined',
    href: `${repoUrl}/tree/main/bench`,
  },
  {
    name: 'Developer research',
    detail: 'Thirty-minute calls with teams building agents, written up as a public report.',
    status: 'Open now',
    href: '/research',
  },
];

export default function HomePage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="mx-auto w-full max-w-[1040px] px-5 pb-28 sm:px-8">
      <section className="grid gap-10 pt-16 pb-14 md:grid-cols-[1.25fr_1fr] md:gap-16 md:pt-24 md:pb-20">
        <div>
          <p className="flex items-center gap-3 text-[13px] font-medium text-ink">
            Agent Identity
            <span aria-hidden className="h-3.5 w-px bg-line" />
            <span className="text-soft">A guide by Shola Jegede</span>
          </p>
          <h1 className="display mt-6 text-[44px] text-ink sm:text-[60px] md:text-[68px]">
            Every agent gets its own identity.
          </h1>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/guide/1"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium tracking-[-0.01em] text-paper transition-opacity hover:opacity-85"
            >
              Read chapter 1
            </Link>
            <a
              href={repoUrl}
              className="rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-medium tracking-[-0.01em] text-ink transition-colors hover:border-soft"
            >
              View on GitHub
            </a>
          </div>
        </div>
        <p className="self-end text-[18px] leading-[30px] text-soft md:pb-1">
          <span className="text-ink">Most agents call your API with a token they borrowed from a user.</span>{' '}
          This guide shows how to give each agent an identity of its own instead, and how to check every tool
          call before it runs. All the examples are working code on Kinde.
        </p>
      </section>

      <section aria-label="Try the access check" className="pb-24">
        <AccessCheck />
        <div className="mt-3 flex flex-wrap justify-between gap-2 text-[13px]">
          <p className="text-ink">The model can ask for any tool, but the call only goes through if every check passes.</p>
          <p className="text-soft">Pick a request to see which check stops it.</p>
        </div>
      </section>

      <section aria-labelledby="questions" className="pb-24">
        <SectionHead
          id="questions"
          title="Four things to know before a tool runs."
          lead="The agent's token answers the first one. For the other three you also need the user's token, a delegation and a log of every call."
          link={{ href: '/guide/1', text: 'Read chapter 1' }}
        />
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <Well title="Who is acting?" body="The agent itself, using an identity that belongs to one tenant rather than a key your whole product shares.">
            <Claims
              heading="Agent token, decoded"
              rows={[
                ['iss', 'https://yourapp.kinde.com'],
                ['azp', 'c91e…7d20'],
                ['agent_id', 'refund-agent'],
                ['agent_org', 'org_4f1c'],
                ['exp', 'in 59 min'],
              ]}
            />
          </Well>
          <Well title="Who is it acting for?" body="The user comes along as a separate token. A delegation your app signs says which user gave this agent the task.">
            <Claims
              heading="Delegation, signed by your app"
              rows={[
                ['sub', 'kp_5c1e…4c8e'],
                ['act.sub', 'refund-agent'],
                ['agent_org', 'org_4f1c'],
                ['scope', 'orders:read refunds:create'],
                ['exp', 'in 11 min'],
              ]}
              tone="signal"
            />
          </Well>
          <Well title="What may it do right now?" body="Only what the user, the agent and the delegation all allow. If any one of them says no, the call stops.">
            <Panel heading="Scopes for this request">
              <table className="w-full font-mono text-[12.5px]">
                <thead>
                  <tr className="text-left text-soft">
                    <th className="pb-2 font-normal" scope="col">scope</th>
                    <th className="pb-2 font-normal" scope="col">user</th>
                    <th className="pb-2 font-normal" scope="col">agent</th>
                    <th className="pb-2 font-normal" scope="col">delegation</th>
                  </tr>
                </thead>
                <tbody className="text-ink">
                  <ScopeRow scope="orders:read" cells={[true, true, true]} />
                  <ScopeRow scope="refunds:create" cells={[true, true, true]} />
                  <ScopeRow scope="orders:delete" cells={[true, false, false]} />
                </tbody>
              </table>
            </Panel>
          </Well>
          <Well title="What did it do?" body="Every call gets logged with the agent, the tenant, the run and the person who started it.">
            <Panel heading="Audit trail, run 019b0a6e">
              <ul className="space-y-2 font-mono text-[12.5px]">
                <Audit time="14:02:07" tool="orders.read" result="allow" />
                <Audit time="14:02:09" tool="refunds.create" result="allow" />
                <Audit time="14:02:12" tool="orders.delete" result="deny: scope" />
              </ul>
            </Panel>
          </Well>
        </div>
      </section>

      <section aria-labelledby="modes" className="pb-24">
        <SectionHead
          id="modes"
          title="Where an agent runs decides which tokens it holds."
          link={{ href: '/guide/1#the-three-modes', text: 'How the modes work' }}
        />
        <div className="mt-10 grid overflow-hidden rounded-[28px] bg-well md:grid-cols-3">
          {modes.map((mode, index) => (
            <article
              key={mode.name}
              className={`flex flex-col p-6 md:p-7 ${index > 0 ? 'border-t border-line md:border-t-0 md:border-l' : ''}`}
            >
              <h3 className="heading text-[22px] text-ink">{mode.name}</h3>
              <p className="mt-2 text-[15px] leading-6 text-soft">{mode.when}</p>
              <ul className="mt-6 mb-6 flex flex-wrap gap-1.5" aria-label="Credentials it holds">
                {mode.holds.map((item) => (
                  <li
                    key={item.label}
                    className={`rounded-full border px-3 py-1 font-mono text-[12px] ${
                      item.tone === 'signal'
                        ? 'border-signal/30 bg-signal-tint text-signal'
                        : 'border-line bg-panel text-ink'
                    }`}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-4 text-[15px] leading-6 text-ink md:mt-auto">{mode.may}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="parts" className="pb-24">
        <SectionHead
          id="parts"
          title="What's in the project."
          link={{ href: repoUrl, text: 'View on GitHub' }}
        />
        <ul className="mt-8">
          {parts.map((part) => (
            <li key={part.name} className="border-b border-line">
              <Link
                href={part.href}
                className="group grid gap-1 py-5 sm:grid-cols-[220px_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="text-[17px] font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                  {part.name}
                </span>
                <span className="text-[15px] leading-6 text-soft">{part.detail}</span>
                <span className="text-[13px] text-soft sm:text-right">{part.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="research"
        className="grid gap-6 rounded-[28px] border border-dashed border-soft/40 p-7 md:grid-cols-[1fr_auto] md:items-end md:p-9"
      >
        <div>
          <h2 id="research" className="heading text-[26px] text-ink">
            Building agents that call real APIs?
          </h2>
          <p className="mt-2 max-w-lg text-[15px] leading-6 text-soft">
            I&apos;m talking to developers about how they handle agent identity today, and what I hear decides
            what the guide covers next. It&apos;s a 30-minute call.
          </p>
        </div>
        <Link
          href="/research"
          className="justify-self-start rounded-full bg-ink px-5 py-2.5 text-sm font-medium tracking-[-0.01em] text-paper transition-opacity hover:opacity-85"
        >
          Book a call
        </Link>
      </section>
    </main>
    </>
  );
}

function Well({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <article className="flex flex-col rounded-[28px] bg-well p-6 md:p-7">
      <h3 className="heading text-[22px] text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-[15px] leading-6 text-soft">{body}</p>
      <div className="mt-8 md:mt-auto md:pt-8">{children}</div>
    </article>
  );
}

function Panel({ heading, children, tone }: { heading: string; children: ReactNode; tone?: 'signal' }) {
  return (
    <div
      className={`rounded-2xl border bg-panel p-4 shadow-[0_1px_2px_rgba(18,20,23,0.04)] ${
        tone === 'signal' ? 'border-signal/30' : 'border-line'
      }`}
    >
      <p className={`mb-3 text-[12.5px] ${tone === 'signal' ? 'text-signal' : 'text-soft'}`}>{heading}</p>
      {children}
    </div>
  );
}

function Claims({ heading, rows, tone }: { heading: string; rows: [string, string][]; tone?: 'signal' }) {
  return (
    <Panel heading={heading} tone={tone}>
      <dl className="space-y-1.5 font-mono text-[12.5px]">
        {rows.map(([key, value]) => (
          <div key={key} className="flex gap-3">
            <dt className="w-20 shrink-0 text-soft">{key}</dt>
            <dd className="truncate text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

function ScopeRow({ scope, cells }: { scope: string; cells: boolean[] }) {
  const granted = cells.every(Boolean);
  return (
    <tr className="border-t border-line">
      <th scope="row" className={`py-1.5 text-left font-normal ${granted ? 'text-ink' : 'text-soft line-through'}`}>
        {scope}
      </th>
      {cells.map((value, index) => (
        <td key={index} className={`py-1.5 ${value ? 'text-allow' : 'text-deny'}`}>
          {value ? 'yes' : 'no'}
        </td>
      ))}
    </tr>
  );
}

function Audit({ time, tool, result }: { time: string; tool: string; result: string }) {
  const allowed = result === 'allow';
  return (
    <li className="flex items-baseline gap-3">
      <span className="text-soft">{time}</span>
      <span className="text-ink">{tool}</span>
      <span className={`ml-auto ${allowed ? 'text-allow' : 'text-deny'}`}>{result}</span>
    </li>
  );
}
