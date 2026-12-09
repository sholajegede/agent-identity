type Chip = { label: string; tone?: 'primary' };

type Mode = {
  name: string;
  when: string;
  chips: Chip[];
  note?: string;
};

const modes: Mode[] = [
  {
    name: 'In-app assistant',
    when: 'A user is in a session',
    chips: [{ label: 'User token' }],
    note: 'No credential of its own',
  },
  {
    name: 'Background agent',
    when: 'No user is present',
    chips: [{ label: 'Agent token' }],
    note: 'One M2M app per agent per tenant',
  },
  {
    name: 'Agent acting for a user',
    when: 'A user started the task',
    chips: [
      { label: 'Agent token' },
      { label: 'User token' },
      { label: 'Signed delegation', tone: 'primary' },
    ],
  },
];

const COL_W = 208;
const COL_GAP = 32;
const PAD = 16;
const CARD_Y = 16;
const CARD_H = 212;
const CHECK_Y = 268;
const API_Y = 348;
const WIDTH = PAD * 2 + COL_W * 3 + COL_GAP * 2;

export function ModesDiagram() {
  return (
    <figure className="not-prose my-8">
      <svg
        viewBox={`0 0 ${WIDTH} 404`}
        role="img"
        aria-labelledby="modes-title modes-desc"
        className="h-auto w-full"
      >
        <title id="modes-title">The three agent modes and the credentials each one holds</title>
        <desc id="modes-desc">
          An in-app assistant holds the user token. A background agent holds its own agent token.
          An agent acting for a user holds its agent token, the user token and a signed delegation.
          All three pass through one access check in plain code before reaching an API or MCP tool.
        </desc>
        <defs>
          <marker
            id="modes-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 5 0 10z" className="fill-fd-muted-foreground" />
          </marker>
        </defs>

        {modes.map((mode, i) => {
          const x = PAD + i * (COL_W + COL_GAP);
          const cx = x + COL_W / 2;
          const chipTop = mode.chips.length === 1 ? 104 : 96;

          return (
            <g key={mode.name}>
              <rect
                x={x}
                y={CARD_Y}
                width={COL_W}
                height={CARD_H}
                rx={12}
                className="fill-fd-card stroke-fd-border"
              />
              <text x={x + 16} y={48} className="fill-fd-foreground text-[15px] font-semibold">
                {mode.name}
              </text>
              <text x={x + 16} y={68} className="fill-fd-muted-foreground text-[12px]">
                {mode.when}
              </text>

              {mode.chips.map((chip, j) => {
                const y = chipTop + j * 42;
                const primary = chip.tone === 'primary';
                return (
                  <g key={chip.label}>
                    <rect
                      x={x + 16}
                      y={y}
                      width={COL_W - 32}
                      height={34}
                      rx={8}
                      className={
                        primary
                          ? 'fill-fd-primary/10 stroke-fd-primary'
                          : 'fill-fd-secondary stroke-fd-border'
                      }
                    />
                    <text
                      x={cx}
                      y={y + 21.5}
                      textAnchor="middle"
                      className={`text-[13px] font-medium ${primary ? 'fill-fd-primary' : 'fill-fd-foreground'}`}
                    >
                      {chip.label}
                    </text>
                  </g>
                );
              })}

              {mode.note ? (
                <text
                  x={cx}
                  y={chipTop + 60}
                  textAnchor="middle"
                  className="fill-fd-muted-foreground text-[12px]"
                >
                  {mode.note}
                </text>
              ) : null}

              <line
                x1={cx}
                y1={CARD_Y + CARD_H}
                x2={cx}
                y2={CHECK_Y - 2}
                className="stroke-fd-muted-foreground"
                markerEnd="url(#modes-arrow)"
              />
            </g>
          );
        })}

        <rect
          x={PAD}
          y={CHECK_Y}
          width={WIDTH - PAD * 2}
          height={48}
          rx={10}
          className="fill-fd-foreground"
        />
        <text
          x={WIDTH / 2}
          y={CHECK_Y + 29}
          textAnchor="middle"
          className="fill-fd-background text-[14px] font-semibold"
        >
          Access check in plain code: identity, tenant, scopes, delegation
        </text>

        <line
          x1={WIDTH / 2}
          y1={CHECK_Y + 48}
          x2={WIDTH / 2}
          y2={API_Y - 2}
          className="stroke-fd-muted-foreground"
          markerEnd="url(#modes-arrow)"
        />

        <rect
          x={WIDTH / 2 - 140}
          y={API_Y}
          width={280}
          height={40}
          rx={10}
          className="fill-fd-card stroke-fd-border"
        />
        <text
          x={WIDTH / 2}
          y={API_Y + 25}
          textAnchor="middle"
          className="fill-fd-foreground text-[13px] font-medium"
        >
          Your API or MCP tool
        </text>
      </svg>
      <figcaption className="mt-3 text-center text-sm text-fd-muted-foreground">
        Each mode holds different credentials. All three meet the same check before a tool runs.
      </figcaption>
    </figure>
  );
}
