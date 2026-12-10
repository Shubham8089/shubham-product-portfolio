import { ArrowDown, ArrowRight } from "lucide-react";
import type { Block } from "@/lib/blogs/types";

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

type Of<T extends Block["t"]> = Extract<Block, { t: T }>;

/* ---------- decision flow ---------- */

export function FlowDiagram({ caption, steps, end }: Omit<Of<"flow">, "t">) {
  return (
    <Figure caption={caption}>
      <ol>
        {steps.map((s, i) => (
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
        <p className="font-mono text-xs text-accent">0{steps.length + 1}</p>
        <p className="mt-1 text-sm font-semibold text-text">{end.title}</p>
        <p className="mt-1 text-sm leading-snug text-text-muted">{end.text}</p>
      </div>
    </Figure>
  );
}

/* ---------- sequence diagram ---------- */

export function SequenceDiagram({ caption, lanes, msgs, band }: Omit<Of<"sequence">, "t">) {
  const W = 780;
  const pad = 120;
  const xs = lanes.map((_, i) =>
    lanes.length === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (lanes.length - 1),
  );
  const top = 92;
  const step = 56;
  const h = top + msgs.length * step + 20;
  const uid = caption.replace(/[^a-z]/gi, "").slice(0, 8);
  return (
    <Figure caption={caption}>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${h}`}
          role="img"
          aria-label={caption}
          className="min-w-[620px] text-text"
        >
          <defs>
            <marker
              id={`arrow-${uid}`}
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

          {band && (
            <rect
              x="20"
              y={top + step * band[0] - 28}
              width="740"
              height={step * (band[1] - band[0] + 1) - 4}
              rx="12"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeDasharray="4 4"
              strokeOpacity="0.6"
            />
          )}

          {lanes.map((l, i) => (
            <g key={l.label}>
              <rect
                x={xs[i] - 80}
                y="6"
                width="160"
                height="50"
                rx="10"
                fill="var(--surface)"
                stroke="var(--border-strong)"
              />
              <text
                x={xs[i]}
                y="28"
                textAnchor="middle"
                fontSize="17"
                fontWeight="600"
                fill="currentColor"
              >
                {l.label}
              </text>
              <text x={xs[i]} y="46" textAnchor="middle" fontSize="13" fill="var(--text-muted)">
                {l.sub}
              </text>
              <line
                x1={xs[i]}
                y1="56"
                x2={xs[i]}
                y2={h - 6}
                stroke="var(--border-strong)"
                strokeDasharray="5 5"
              />
            </g>
          ))}

          {msgs.map((m, i) => {
            const y = top + i * step;
            const x1 = xs[m.from];
            const x2 = xs[m.to];
            if (m.from === m.to) {
              const bw = 330;
              return (
                <g key={m.text}>
                  <rect
                    x={x1 - bw / 2}
                    y={y - 18}
                    width={bw}
                    height="30"
                    rx="8"
                    fill="var(--surface)"
                    stroke="var(--border-strong)"
                    strokeDasharray={m.dashed ? "4 3" : undefined}
                  />
                  <text x={x1} y={y + 2} textAnchor="middle" fontSize="14" fill="currentColor">
                    {m.text}
                  </text>
                </g>
              );
            }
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
                  markerEnd={`url(#arrow-${uid})`}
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

/* ---------- tier cards on a ladder ---------- */

export function TiersDiagram({ caption, rows, items }: Omit<Of<"tiers">, "t">) {
  const last = items.length - 1;
  return (
    <Figure caption={caption}>
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(190px, 1fr))` }}
      >
        {items.map((t, i) => (
          <div
            key={t.name}
            style={{ marginTop: `${(last - i) * 2}rem` }}
            className={`flex flex-col rounded-xl border p-4 max-sm:!mt-0 ${
              i === last ? "border-accent/50 bg-accent/10" : "border-border-strong bg-bg"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Tier 0{i + 1}
            </p>
            <p className="mt-1 text-base font-semibold text-text">{t.name}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-text-faint">
              {rows[0]}
            </p>
            <p className="text-sm leading-snug text-text-muted">{t.a}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-text-faint">
              {rows[1]}
            </p>
            <p className="text-sm leading-snug text-text-muted">{t.b}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* ---------- a path with stops ---------- */

export function PathDiagram({ caption, stops }: Omit<Of<"path">, "t">) {
  return (
    <Figure caption={caption}>
      <ol className="relative space-y-0">
        {stops.map((s, i) => (
          <li key={s.name} className="relative flex gap-4 pb-6 last:pb-0">
            {i < stops.length - 1 && (
              <span className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-border-strong" />
            )}
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/10 font-mono text-xs text-accent">
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-text">{s.name}</p>
              <p className="mt-1 text-sm leading-snug text-text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ---------- side by side ---------- */

export function CompareDiagram({ caption, cols }: Omit<Of<"compare">, "t">) {
  return (
    <Figure caption={caption}>
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))` }}
      >
        {cols.map((c) => (
          <div key={c.title} className="rounded-xl border border-border-strong bg-bg p-4">
            <p className="text-base font-semibold text-text">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-snug text-text-muted">
                  <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  );
}
