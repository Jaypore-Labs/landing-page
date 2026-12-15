/**
 * Article graphics for MDX posts: charts and diagrams drawn in HTML/SVG with
 * the site's tokens (no image assets, per the no-photography rule).
 *
 * MDX is compiled with next-mdx-remote's default `blockJS`, so props must be
 * plain strings. Lists use a tiny text format:
 *   - items are separated by "|"
 *   - within an item, fields are separated by "::"
 *   - a trailing "*" on the first field marks the highlighted item
 */
import type { ReactNode } from "react";

type Row = { fields: string[]; hot: boolean };

function rows(src: string | undefined): Row[] {
  if (!src) return [];
  return src
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => {
      const fields = item.split("::").map((f) => f.trim());
      const hot = fields[0].endsWith("*");
      if (hot) fields[0] = fields[0].slice(0, -1).trim();
      return { fields, hot };
    });
}

function fmt(n: number, format?: string) {
  if (format === "pct") return `${n}%`;
  if (format === "x") return `${n}x`;
  if (format === "usd") return `$${n.toLocaleString("en-US")}`;
  if (format === "k") return n >= 1000 ? `${Math.round(n / 1000).toLocaleString("en-US")}k` : `${n}`;
  return n.toLocaleString("en-US");
}

/* ------------------------------------------------------------------ */

export function Figure({
  title,
  caption,
  source,
  children,
}: {
  title?: string;
  caption?: string;
  source?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-12 border border-line bg-paper-light">
      {title ? (
        <div className="flex items-center gap-3 border-b border-line px-5 sm:px-7 py-4">
          <span aria-hidden className="h-2 w-2 bg-accent" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">{title}</span>
        </div>
      ) : null}
      <div className="px-5 sm:px-7 py-7">{children}</div>
      {caption || source ? (
        <figcaption className="border-t border-line px-5 sm:px-7 py-4 text-[13.5px] leading-relaxed text-ink-mute">
          {caption}
          {source ? <span className="block mt-1">Source: {source}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* Horizontal bar chart: one series, highlighted bars in accent. ------- */

export function BarChart({
  title,
  data,
  format,
  caption,
  source,
}: {
  title?: string;
  data: string;
  format?: string;
  caption?: string;
  source?: string;
}) {
  const items = rows(data).map((r) => ({ label: r.fields[0], value: Number(r.fields[1]), hot: r.hot }));
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <Figure title={title} caption={caption} source={source}>
      <div role="list" className="space-y-3.5">
        {items.map((it) => (
          <div
            role="listitem"
            key={it.label}
            title={`${it.label}: ${fmt(it.value, format)}`}
            className="grid grid-cols-[minmax(0,9.5rem)_1fr] sm:grid-cols-[minmax(0,13rem)_1fr] items-center gap-3 sm:gap-4"
          >
            <span className={`truncate text-[13.5px] ${it.hot ? "text-ink font-semibold" : "text-ink-soft"}`}>
              {it.label}
            </span>
            <span className="flex items-center gap-2.5 min-w-0">
              <span
                className={`block h-4 rounded-r-[4px] ${it.hot ? "bg-accent" : "bg-ink-mute/45"}`}
                style={{ width: `${Math.max((it.value / max) * 82, 1.5)}%` }}
              />
              <span className={`mono shrink-0 text-[12.5px] ${it.hot ? "text-ink" : "text-ink-mute"}`}>
                {fmt(it.value, format)}
              </span>
            </span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* Big numbers. items="value::label::note | ..." ---------------------- */

export function Stats({ items, caption, source }: { items: string; caption?: string; source?: string }) {
  const list = rows(items);
  return (
    <Figure caption={caption} source={source}>
      <div className={`grid gap-px bg-line ${list.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {list.map((r) => (
          <div key={r.fields[1]} className="bg-paper-light p-5 sm:p-6">
            <div className={`display text-[2.6rem] leading-none ${r.hot ? "text-accent" : "text-ink"}`}>
              {r.fields[0]}
            </div>
            <div className="mt-3 text-[14.5px] leading-snug text-ink">{r.fields[1]}</div>
            {r.fields[2] ? <div className="mt-1.5 text-[13px] leading-snug text-ink-mute">{r.fields[2]}</div> : null}
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* Numbered process. steps="Title::body | ..." ------------------------- */

export function Flow({ title, steps, caption }: { title?: string; steps: string; caption?: string }) {
  const list = rows(steps);
  return (
    <Figure title={title} caption={caption}>
      <ol className="grid gap-px bg-line sm:grid-flow-col sm:auto-cols-fr list-none !ml-0 !mb-0 !space-y-0">
        {list.map((r, i) => (
          <li key={r.fields[0]} className="relative bg-paper-light p-5 !pl-5">
            <div className="flex items-center gap-2">
              <span className={`mono text-[12px] ${r.hot ? "text-accent" : "text-ink-mute"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < list.length - 1 ? (
                <span aria-hidden className="hidden sm:block h-px flex-1 bg-line-strong" />
              ) : null}
            </div>
            <div className={`mt-3 text-[15px] font-semibold leading-snug ${r.hot ? "text-accent-ink" : "text-ink"}`}>
              {r.fields[0]}
            </div>
            {r.fields[1] ? <p className="!mb-0 mt-2 !text-[13.5px] !leading-relaxed text-ink-mute">{r.fields[1]}</p> : null}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* Two-column contrast. left="item | item" right="item | item" -------- */

export function Compare({
  title,
  leftTitle,
  rightTitle,
  left,
  right,
  caption,
}: {
  title?: string;
  leftTitle: string;
  rightTitle: string;
  left: string;
  right: string;
  caption?: string;
}) {
  const col = (heading: string, src: string, hot: boolean) => (
    <div className="bg-paper-light p-5 sm:p-6">
      <div className={`text-[12.5px] font-semibold uppercase tracking-[0.12em] ${hot ? "text-accent-ink" : "text-ink-mute"}`}>
        {heading}
      </div>
      <ul className="!ml-0 mt-4 !mb-0 list-none !space-y-3">
        {rows(src).map((r) => (
          <li key={r.fields[0]} className="flex gap-3 !pl-0 text-[14.5px] leading-snug text-ink-soft">
            <span aria-hidden className={`mt-[7px] h-1.5 w-1.5 shrink-0 ${hot ? "bg-accent" : "bg-ink-mute"}`} />
            <span>{r.fields[0]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <Figure title={title} caption={caption}>
      <div className="grid gap-px bg-line sm:grid-cols-2">
        {col(leftTitle, left, false)}
        {col(rightTitle, right, true)}
      </div>
    </Figure>
  );
}

/* Layer stack, top to bottom. layers="Name::note | ..." --------------- */

export function Layers({ title, layers, caption }: { title?: string; layers: string; caption?: string }) {
  const list = rows(layers);
  return (
    <Figure title={title} caption={caption}>
      <div className="space-y-1.5">
        {list.map((r, i) => (
          <div
            key={r.fields[0]}
            className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 border px-4 py-3.5 ${
              r.hot ? "border-accent bg-accent/10" : "border-line bg-paper"
            }`}
            style={{ marginLeft: `${i * 1.5}%`, marginRight: `${i * 1.5}%` }}
          >
            <span className={`text-[14.5px] font-semibold sm:w-48 shrink-0 ${r.hot ? "text-accent-ink" : "text-ink"}`}>
              {r.fields[0]}
            </span>
            <span className="text-[13.5px] leading-snug text-ink-mute">{r.fields[1]}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* A spectrum between two poles with labelled positions. --------------
   marks="Label::position 0-100 | ..." */

export function Spectrum({
  title,
  leftLabel,
  rightLabel,
  marks,
  caption,
}: {
  title?: string;
  leftLabel: string;
  rightLabel: string;
  marks: string;
  caption?: string;
}) {
  const list = rows(marks).map((r) => ({ label: r.fields[0], pos: Number(r.fields[1]), note: r.fields[2], hot: r.hot }));
  return (
    <Figure title={title} caption={caption}>
      <div className="relative pt-2">
        <div className="h-1.5 w-full bg-gradient-to-r from-accent via-ink-mute/40 to-ink-mute/15" />
        <div className="mt-2 flex justify-between text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-mute">
          <span className="text-accent-ink">{leftLabel}</span>
          <span>{rightLabel}</span>
        </div>
        <ol className="!ml-0 mt-6 !mb-0 list-none grid gap-px bg-line sm:grid-cols-2 !space-y-0">
          {list.map((m) => (
            <li key={m.label} className="bg-paper-light p-4 !pl-4">
              <div className="flex items-center gap-3">
                <span className="relative h-1 w-20 shrink-0 bg-line-strong" aria-hidden>
                  <span
                    className={`absolute -top-[5px] h-[14px] w-[14px] rounded-full border-2 border-paper-light ${m.hot ? "bg-accent" : "bg-ink-soft"}`}
                    style={{ left: `calc(${m.pos}% - 7px)` }}
                  />
                </span>
                <span className={`text-[14.5px] font-semibold ${m.hot ? "text-accent-ink" : "text-ink"}`}>{m.label}</span>
              </div>
              {m.note ? <p className="!mb-0 mt-2 !text-[13.5px] !leading-relaxed text-ink-mute">{m.note}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}

/* 2x2 matrix. items="Label::x 0-100::y 0-100 | ...", quadrants="TL|TR|BL|BR" */

export function Matrix({
  title,
  xLabel,
  yLabel,
  quadrants,
  items,
  caption,
}: {
  title?: string;
  xLabel: string;
  yLabel: string;
  quadrants: string;
  items: string;
  caption?: string;
}) {
  const q = quadrants.split("|").map((s) => s.trim());
  const pts = rows(items).map((r) => ({ label: r.fields[0], x: Number(r.fields[1]), y: Number(r.fields[2]), hot: r.hot }));
  const W = 560;
  const H = 400;
  const P = 36;
  const px = (x: number) => P + (x / 100) * (W - 2 * P);
  const py = (y: number) => H - P - 16 - (y / 100) * (H - 2 * P - 52);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? "Matrix"} className="w-full h-auto" style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}>
        <rect x={P} y={P} width={W - 2 * P} height={H - 2 * P} fill="none" stroke="rgba(245,240,232,0.14)" />
        <line x1={W / 2} y1={P} x2={W / 2} y2={H - P} stroke="rgba(245,240,232,0.14)" />
        <line x1={P} y1={H / 2} x2={W - P} y2={H / 2} stroke="rgba(245,240,232,0.14)" />
        {[
          [P + 10, P + 20, "start", q[0]],
          [W - P - 10, P + 20, "end", q[1]],
          [P + 10, H - P - 12, "start", q[2]],
          [W - P - 10, H - P - 12, "end", q[3]],
        ].map(([x, y, a, t], i) => (
          <text key={i} x={x as number} y={y as number} textAnchor={a as "start" | "end"} fill={i === 1 ? "#ff6a42" : "#8f887d"} fontSize="11" fontWeight="600" letterSpacing="1.1">
            {String(t ?? "").toUpperCase()}
          </text>
        ))}
        <text x={W / 2} y={H - 10} textAnchor="middle" fill="#8f887d" fontSize="11.5">{xLabel} →</text>
        <text x={14} y={H / 2} textAnchor="middle" fill="#8f887d" fontSize="11.5" transform={`rotate(-90 14 ${H / 2})`}>{yLabel} →</text>
        {pts.map((p) => (
          <g key={p.label}>
            <title>{p.label}</title>
            <circle cx={px(p.x)} cy={py(p.y)} r="6" fill={p.hot ? "#ff4d1f" : "#cbc4b8"} stroke="#161616" strokeWidth="2" />
            <text x={px(p.x) + (p.x > 70 ? -11 : 11)} y={py(p.y) + 4} textAnchor={p.x > 70 ? "end" : "start"} fill={p.hot ? "#f5f0e8" : "#cbc4b8"} fontSize="12.5" fontWeight={p.hot ? 600 : 400}>
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

/* Timeline. items="When::What::detail | ..." ------------------------- */

export function Timeline({ title, items, caption }: { title?: string; items: string; caption?: string }) {
  const list = rows(items);
  return (
    <Figure title={title} caption={caption}>
      <ol className="relative !ml-0 !mb-0 list-none border-l border-line-strong !space-y-6 pl-6">
        {list.map((r) => (
          <li key={r.fields[0] + r.fields[1]} className="relative !pl-0">
            <span
              aria-hidden
              className={`absolute -left-[31px] top-[5px] h-2.5 w-2.5 rounded-full ring-4 ring-paper-light ${r.hot ? "bg-accent" : "bg-ink-mute"}`}
            />
            <div className={`mono text-[12px] uppercase tracking-[0.08em] ${r.hot ? "text-accent-ink" : "text-ink-mute"}`}>{r.fields[0]}</div>
            <div className="mt-1 text-[15px] font-semibold text-ink">{r.fields[1]}</div>
            {r.fields[2] ? <p className="!mb-0 mt-1 !text-[13.5px] !leading-relaxed text-ink-mute">{r.fields[2]}</p> : null}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* Pull quote / key line. --------------------------------------------- */

export function KeyLine({ children }: { children: ReactNode }) {
  return (
    <div className="my-12 border-y border-line py-8">
      <div aria-hidden className="mb-5 h-[3px] w-10 bg-accent" />
      <div className="display text-[1.75rem] sm:text-[2rem] leading-[1.2] text-ink [&_p]:!text-ink [&_p]:!text-[inherit] [&_p]:!leading-[inherit] [&_p]:!mb-0">
        {children}
      </div>
    </div>
  );
}

export const articleGraphics = { Figure, BarChart, Stats, Flow, Compare, Layers, Spectrum, Matrix, Timeline, KeyLine };
