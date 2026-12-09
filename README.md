# agent-identity

Identity and access for AI agents, built on [Kinde](https://kinde.com). This repo holds an open-source package, a developer guide, reference apps and a benchmark, and all of them share one model of what an agent's identity is.

## Why it exists

Most agents that call APIs today borrow a credential: the signed-in user's token, one API key that every agent shares, or a single service account for the whole product. That works until something goes wrong. Then nobody can tell what the agent did and what the person did, one bad agent can't be turned off without breaking the rest, and a poisoned prompt can steer the agent into another customer's data.

An agent needs four answers from identity:

1. **Who is acting?** The agent itself, with its own identity in each tenant.
2. **Who is it acting for?** The user, carried as a separate token and tied to the agent by a signed delegation.
3. **What may it do right now?** Whatever plain code allows after checking identity, tenant, scopes and delegation. The model can ask for a tool call. It can't grant one.
4. **What did it do?** An audit record for every action, naming the agent, the tenant, the run and the person behind it.

Kinde answers the first two and part of the third. This repo builds the rest in the open and records each place Kinde stops in a gap log, with a link to Kinde's docs.

## How it fits together

Every agent runs in one of three modes, and the mode decides which credentials it holds. All three meet the same access check before a tool runs.

```mermaid
flowchart LR
  subgraph assistant[In-app assistant]
    UT1[User token]
  end
  subgraph background[Background agent]
    AT2[Agent token]
  end
  subgraph onbehalf[Agent acting for a user]
    AT3[Agent token]
    UT3[User token]
    D3[Signed delegation]
  end
  UT1 --> CHECK
  AT2 --> CHECK
  AT3 --> CHECK
  UT3 --> CHECK
  D3 --> CHECK
  CHECK[Access check in plain code] --> TOOL[Your API or MCP tool]
  CHECK --> AUDIT[(Audit record)]
```

[ADR-001](docs/adr/001-what-an-agent-identity-is.md) records the decisions behind this model: one identity per agent per tenant, a run as a correlation ID, and the user as a separate token.

## What's in the repo

| Path | What it holds |
| --- | --- |
| [`apps/guide`](apps/guide) | *The Developer's Guide to AI Agent Identity*, served at [sholajegede.com/agent-identity](https://sholajegede.com/agent-identity). Next.js and Fumadocs, with `llms.txt` for coding agents |
| [`packages`](packages) | `kinde-agent-identity` for npm and its Python counterpart for PyPI |
| [`examples`](examples) | Reference apps for each mode, and framework examples on one Kinde identity |
| [`bench`](bench) | Agent-auth tasks graded by tests, run across coding agents and models |
| [`integrations`](integrations) | The guide packaged for Claude Code, Gemini CLI, Codex and Grok Build |
| [`docs/adr`](docs/adr) | Architecture decision records |

## Run the guide locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

The guide serves under a base path, so open [http://localhost:3000/agent-identity](http://localhost:3000/agent-identity).

To show the research sign-up form and booking calendar, copy `apps/guide/.env.example` to `apps/guide/.env.local` and set `NEXT_PUBLIC_TALLY_FORM_ID` and `NEXT_PUBLIC_CAL_LINK`.

## Deploy

The guide deploys to Vercel as its own project:

- **Root Directory:** `apps/guide`
- **Framework preset:** Next.js
- **Environment variables:** `NEXT_PUBLIC_TALLY_FORM_ID`, `NEXT_PUBLIC_CAL_LINK`

The app sets `basePath: '/agent-identity'`, and sholajegede.com rewrites `/agent-identity/:path*` to the Vercel deployment.

## License

[MIT](LICENSE)
