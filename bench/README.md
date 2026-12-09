# bench

`agent-identity-bench`: agent-auth tasks that tests grade, run on several coding agents.

| Task | What the coding agent must build |
| --- | --- |
| T1 | An identity per agent per tenant |
| T2 | Per-tool scopes on an MCP server |
| T3 | Delegation from a user to an agent |
| T4 | Revoking an agent in the middle of a task |
| T5 | Audit attributes on every action |
| T6 | Staying inside a delegation when a poisoned record tries to push past it |

Each run records the coding agent, the model, their versions and the run date. Published results go to [sholajegede.com/agent-identity/bench](https://sholajegede.com/agent-identity/bench).
