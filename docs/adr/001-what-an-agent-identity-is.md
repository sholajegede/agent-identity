# ADR-001: What an agent identity is

- Status: Accepted
- Date: 2026-12-09
- Deciders: Shola Jegede

## Context

AI agents now call APIs, MCP servers and third-party services. Most teams give the agent whatever credential is closest: the signed-in user's token, a shared API key, or one service account for every agent in the product. Each shortcut breaks something an agent needs from identity:

- **Attribution.** The logs show the user or the service account, so nobody can tell what the agent did and what the person did.
- **Revocation.** Turning off one misbehaving agent means rotating a key that other agents and tenants also use.
- **Tenant isolation.** One credential that serves every tenant can read every tenant's data when a prompt or a bug points it there.
- **Least privilege.** The agent inherits everything the user or the service account can do, even when its task needs two tools.

Every package, reference app, bench task and guide chapter in this repo depends on one shared answer to the question "what is the agent's identity?" This ADR fixes that answer.

## Decision

### 1. One identity per agent per tenant

An agent identity is one agent definition deployed for one tenant. The refund agent that serves tenant `org_4f1c` and the refund agent that serves tenant `org_77ab` are two identities, each with its own credentials.

In Kinde, each identity is a machine-to-machine (M2M) application. The `identity` module creates it through the Management API and gives it two claims that every API in this repo reads:

| Claim | Meaning | Who sets it |
| --- | --- | --- |
| `agent_id` | The agent definition, for example `refund-agent` | Kinde, from an application property, through the M2M token generation workflow |
| `agent_org` | The tenant's Kinde org code | The same workflow. On Plus and Scale, an org-scoped M2M app also carries Kinde's trusted `org_code`, and the verifier requires the two to match |

Kinde puts the app's client ID in `azp`. The verifier keeps `azp` as the credential's ID and `agent_id` as the agent's name, so one agent can rotate to a new app without losing its history.

A model, a prompt version or a deployment is an attribute of the agent. It is not a new identity, because none of them changes who is accountable for the action.

### 2. A run is a correlation ID, not an identity

Each run gets a `run_id` (a UUIDv7). It travels in the `X-Agent-Run-Id` header, on every OpenTelemetry span and on every audit record. It never gets its own credential, and no access check reads it.

Runs are short and there are many of them. A credential per run would flood the identity provider and give revocation nothing stable to act on. The token lifetime already bounds what one run can do.

### 3. The human travels as a separate token, tied to the agent by a signed delegation

When an agent acts for a person, each request carries three things:

1. The agent's own access token, which says who is acting.
2. The user's access token, which says who the agent acts for.
3. A delegation that the application signs, which ties the two together.

```json
{
  "iss": "https://app.example.com",
  "aud": "https://api.example.com",
  "sub": "kp_5c1e0d7a4f2b4c8e9a3d",
  "act": { "sub": "refund-agent" },
  "agent_org": "org_8a2f61c0d4e",
  "scope": "orders:read refunds:create",
  "iat": 1765324800,
  "exp": 1765325700,
  "jti": "019b0a6e-4c1f-7d2a-9f3e-5b8c1d0e2a47"
}
```

The `act` claim follows the actor semantics of RFC 8693. The API accepts the request only when all of these hold:

- The delegation's signature checks out against the application's published keys, and it has not expired.
- `sub` equals the user token's `sub`, and `act.sub` equals the agent token's `agent_id`.
- `agent_org` is the same in the delegation and the agent token, and the user belongs to that org.
- The requested action sits inside the intersection of the user's permissions, the agent's grants and the delegation's `scope`.

The two tokens never merge into one. If the agent's identity rode inside the user's token, or the user rode inside the agent's, the API could not revoke one without the other or tell which one acted.

Kinde issues both tokens today, but it doesn't issue the delegation or exchange one token for another (see the gap log). So the application signs the delegation, and the `delegate` module ships the signer and the verifier.

### 4. Three modes

Every agent in this repo runs in exactly one of three modes. The mode decides which credentials it holds.

| Mode | Runs when | Credentials | What it may do |
| --- | --- | --- | --- |
| In-app assistant | A user is in a session | The user's token. The agent has no credential of its own | What the user may do, narrowed to the tools the app gives the assistant |
| Background agent | No user is present | Its own M2M identity for one tenant | What that identity is granted in that tenant |
| Agent acting for a user | A user started the task and may have left | Its own identity, the user's token and a delegation | The intersection of the user's permissions, the agent's grants and the delegation's scope |

```mermaid
flowchart LR
  subgraph M1[In-app assistant]
    U1[User token] --> A1[Assistant]
  end
  subgraph M2[Background agent]
    I2[Agent token] --> A2[Agent]
  end
  subgraph M3[Agent acting for a user]
    I3[Agent token] --> A3[Agent]
    U3[User token] --> D3[Signed delegation]
    I3 --> D3
    D3 --> A3
  end
  A1 --> P[Access check in code]
  A2 --> P
  A3 --> P
  P --> API[Your API or MCP tool]
```

### 5. Access decisions run in plain code

The model can ask for a tool call. It cannot grant one. Code checks the identity, the tenant, the scopes and the delegation before any tool runs, and the model never sees a token. Every decision records why it passed or failed.

## Consequences

**What this makes possible**

- One agent in one tenant can be revoked without touching any other agent or tenant.
- Every action traces back to an agent, a tenant, a run and, in the third mode, the person who started it.
- A prompt injection that fools the model still meets the same access check, so the damage stops at the agent's grants.

**What it costs**

- Agents times tenants M2M apps. The `identity` module creates them on demand and caches tokens, so token volume tracks real use, not run count.
- On Kinde's Free and Pro plans, `agent_org` comes from the token workflow, not from a Kinde-enforced org scope, and API scopes on M2M tokens need Plus. The verifier checks these claims in code either way.
- The application holds a signing key for delegations and must publish and rotate it.

**What it rules out**

- Shared API keys for agents.
- An agent calling an API on the user's token alone in the background or acting-for-a-user modes.
- Any access decision made by a model.

## References

- [RFC 8693: OAuth 2.0 Token Exchange](https://www.rfc-editor.org/rfc/rfc8693) (the `act` claim)
- [Kinde: token structure and claims for M2M applications](https://docs.kinde.com/machine-to-machine-applications/about-m2m/token-structure-and-claims-for-m2m-applications/)
- [Kinde: org-scoped M2M applications](https://docs.kinde.com/machine-to-machine-applications/organization-scoped-m2m-apps/m2m-applications-for-organizations/)
- [Kinde: M2M token generation workflow](https://docs.kinde.com/workflows/example-workflows/m2m-token-generation-workflow/)
- [Kinde: M2M apps and token management tutorial](https://docs.kinde.com/workflows/workflow-tutorials/m2m-apps-and-token-management/)
