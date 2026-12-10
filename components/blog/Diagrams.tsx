import { ArrowDown, ArrowRight } from "lucide-react";

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="my-8 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-card)] sm:p-7">
      {children}
      <figcaption className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-faint">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ---------- Level 1: decision flow ---------- */

const GATE_STEPS = [
  {
    q: "Does the feature act on a customer's account in another app?",
    no: "No OAuth. An API key or a file import will do. No gate.",
  },
  {
    q: "Will customers outside your own team connect it?",
    no: "Internal app. Usually no public review. An admin may still approve the install.",
  },
  {
    q: "Does it ask for permissions on private data, like mail, files, contacts or messages?",
    no: "A lighter check. Often a listing form and a privacy policy.",
  },
];

export function GateDiagram() {
  return (
    <Figure caption="Does your spec hit a gate? Read top to bottom.">
      <ol>
        {GATE_STEPS.map((s, i) => (
          <li key={s.q}>
            <div className="grid items-stretch gap-2 sm:grid-cols-[1.15fr_auto_1fr] sm:gap-3">
              <div className="flex gap-3 rounded-xl border border-border-strong bg-bg p-4">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="text-sm font-medium leading-snug text-text">{s.q}</p>
              </div>
              <div className="flex items-center gap-1.5 px-1 font-mono text-[10px] uppercase tracking-widest text-text-faint">
                No
                <ArrowRight size={14} className="hidden sm:block" />
                <ArrowDown size={14} className="sm:hidden" />
              </div>
              <div className="rounded-xl border border-dashed border-border-strong p-4 text-sm leading-snug text-text-muted">
                {s.no}
              </div>
            </div>
            <div className="ml-6 flex h-9 items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-text-faint">
              <span className="h-full w-px bg-border-strong" />
              Yes
              <ArrowDown size={14} />
            </div>
          </li>
        ))}
      </ol>
      <div className="rounded-xl border border-accent/40 bg-accent/10 p-4">
        <p className="font-mono text-xs text-accent">04</p>
        <p className="mt-1 text-sm font-semibold text-text">Full review.</p>
        <p className="mt-1 text-sm leading-snug text-text-muted">
          Plan for questions, a demo video and possible rework. Your date is the build, plus the
          provider&apos;s wait, plus a buffer.
        </p>
      </div>
    </Figure>
  );
}

/* ---------- Level 2: sequence diagram ---------- */

const LANES = [
  { x: 120, label: "Browser", sub: "the user" },
  { x: 390, label: "Your server", sub: "your app" },
  { x: 660, label: "Provider", sub: "sign in and API" },
];

const MSGS: { from: number; to: number; text: string; dashed?: boolean }[] = [
  { from: 0, to: 1, text: "1  Click Connect" },
  { from: 0, to: 2, text: "2  Sent to sign in: client ID, scopes, state" },
  { from: 2, to: 0, text: "3  Sign in and approve the consent screen" },
  { from: 2, to: 1, text: "4  Back to your redirect URI with a code" },
  { from: 1, to: 2, text: "5  Code + client secret, asking for tokens" },
  { from: 2, to: 1, text: "6  Access token + refresh token", dashed: true },
  { from: 1, to: 2, text: "7  API call with the access token" },
  { from: 1, to: 2, text: "8  Token expired: refresh token asks for a new one" },
];

export function SequenceDiagram() {
  const top = 92;
  const step = 56;
  const h = top + MSGS.length * step + 20;
  return (
    <Figure caption="The authorization code flow. Review happens around steps 2 and 3.">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 780 ${h}`}
          role="img"
          aria-label="Sequence diagram of the OAuth authorization code flow between the browser, your server and the provider"
          className="min-w-[620px] text-text"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0L10 5L0 10z" fill="currentColor" />
            </marker>
          </defs>

          {/* review band around steps 2 and 3 */}
          <rect
            x="20"
            y={top + step * 1 - 28}
            width="740"
            height={step * 2 - 4}
            rx="12"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeDasharray="4 4"
            strokeOpacity="0.6"
          />

          {LANES.map((l) => (
            <g key={l.label}>
              <rect
                x={l.x - 80}
                y="6"
                width="160"
                height="50"
                rx="10"
                fill="var(--surface)"
                stroke="var(--border-strong)"
              />
              <text
                x={l.x}
                y="28"
                textAnchor="middle"
                fontSize="17"
                fontWeight="600"
                fill="currentColor"
              >
                {l.label}
              </text>
              <text
                x={l.x}
                y="46"
                textAnchor="middle"
                fontSize="13"
                fill="var(--text-muted)"
              >
                {l.sub}
              </text>
              <line
                x1={l.x}
                y1="56"
                x2={l.x}
                y2={h - 6}
                stroke="var(--border-strong)"
                strokeDasharray="5 5"
              />
            </g>
          ))}

          {MSGS.map((m, i) => {
            const y = top + i * step;
            const x1 = LANES[m.from].x;
            const x2 = LANES[m.to].x;
            const dir = x2 > x1 ? 1 : -1;
            const mid = (x1 + x2) / 2;
            return (
              <g key={m.text}>
                <line
                  x1={x1 + dir * 4}
                  y1={y}
                  x2={x2 - dir * 4}
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray={m.dashed ? "6 4" : undefined}
                  markerEnd="url(#arrow)"
                />
                <text x={mid} y={y - 11} textAnchor="middle" fontSize="15" fill="currentColor">
                  {m.text}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Figure>
  );
}

/* ---------- Level 3: scope ladder ---------- */

const TIERS = [
  {
    name: "Basic",
    reach: "Who the user is. Sign in, name, email.",
    review: "Light. Usually a consent screen and a privacy policy.",
    pad: "sm:mt-16",
  },
  {
    name: "Sensitive",
    reach: "Reads or writes private user data, like mail, calendar or files the app did not create.",
    review: "App verification. A reason per scope and a demo.",
    pad: "sm:mt-8",
  },
  {
    name: "Restricted",
    reach: "Broad access, like every file in a user's drive.",
    review: "Verification plus a yearly security assessment (CASA, on Google).",
    pad: "",
  },
];

export function LadderDiagram() {
  return (
    <Figure caption="Scope tiers. The more private data a permission reaches, the heavier the review.">
      <div className="grid gap-3 sm:grid-cols-3">
        {TIERS.map((t, i) => (
          <div
            key={t.name}
            className={`flex flex-col rounded-xl border p-4 ${t.pad} ${
              i === 2 ? "border-accent/50 bg-accent/10" : "border-border-strong bg-bg"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Tier 0{i + 1}
            </p>
            <p className="mt-1 text-base font-semibold text-text">{t.name}</p>
            <p className="mt-3 text-[11px] font-mono uppercase tracking-wider text-text-faint">
              Reaches
            </p>
            <p className="text-sm leading-snug text-text-muted">{t.reach}</p>
            <p className="mt-3 text-[11px] font-mono uppercase tracking-wider text-text-faint">
              Review
            </p>
            <p className="text-sm leading-snug text-text-muted">{t.review}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}
