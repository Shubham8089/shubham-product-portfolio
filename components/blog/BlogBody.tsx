import type { Block } from "@/lib/blogs";
import { Inline } from "./Inline";
import {
  CompareDiagram,
  FlowDiagram,
  PathDiagram,
  SequenceDiagram,
  TiersDiagram,
} from "./Diagrams";

export function BlogBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mt-12">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2
                key={i}
                id={b.id}
                className="mt-14 scroll-mt-24 text-2xl font-bold tracking-tight text-text sm:text-3xl"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-10 text-lg font-semibold tracking-tight text-text">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="mt-5 text-[17px] leading-[1.75] text-text/90">
                <Inline text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mt-5 space-y-3 text-[17px] leading-[1.7] text-text/90">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-5 space-y-3 text-[17px] leading-[1.7] text-text/90">
                {b.items.map((it, n) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.35em] w-6 shrink-0 font-mono text-sm text-accent">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <aside
                key={i}
                className="mt-8 rounded-2xl border border-accent/30 bg-accent/10 p-5 sm:p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {b.title}
                </p>
                <p className="mt-2 text-base leading-relaxed text-text">
                  <Inline text={b.text} />
                </p>
              </aside>
            );
          case "example":
            return (
              <section
                key={i}
                className="mt-10 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] sm:p-7"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {b.title}
                </p>
                <p className="mt-1 text-sm italic text-text-faint">{b.note}</p>
                {b.paras.map((p) => (
                  <p key={p} className="mt-4 text-base leading-[1.75] text-text/90">
                    {p}
                  </p>
                ))}
              </section>
            );
          case "level":
            return (
              <div
                key={i}
                id={`level-${b.n}`}
                className="mt-20 scroll-mt-24 border-t border-border pt-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-black">
                    Level {b.n}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-faint">
                    {b.title} · {b.time}
                  </span>
                </div>
                <p className="mt-4 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-muted">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    You leave with
                  </span>
                  <br />
                  {b.outcome}
                </p>
              </div>
            );
          case "flow":
            return <FlowDiagram key={i} {...b} />;
          case "sequence":
            return <SequenceDiagram key={i} {...b} />;
          case "tiers":
            return <TiersDiagram key={i} {...b} />;
          case "path":
            return <PathDiagram key={i} {...b} />;
          case "compare":
            return <CompareDiagram key={i} {...b} />;
          case "table":
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-surface-hover">
                      {b.head.map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-widest text-text-muted"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-border align-top">
                        {r.map((c, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-3 leading-snug ${
                              ci === 0 ? "font-medium text-text" : "text-text-muted"
                            }`}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "code":
            return (
              <pre
                key={i}
                className="mt-5 overflow-x-auto rounded-2xl border border-border bg-surface p-5 font-mono text-[13px] leading-relaxed text-text"
              >
                {b.text}
              </pre>
            );
          case "qa":
            return (
              <div key={i} className="mt-6 divide-y divide-border rounded-2xl border border-border">
                {b.items.map((it) => (
                  <details key={it.q} className="group p-5" open>
                    <summary className="cursor-pointer list-none text-base font-semibold text-text">
                      {it.q}
                    </summary>
                    <p className="mt-2 text-base leading-relaxed text-text-muted">{it.a}</p>
                  </details>
                ))}
              </div>
            );
        }
      })}
    </div>
  );
}
