export type Block =
  | { t: "h2"; id: string; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "callout"; title: string; text: string }
  | { t: "example"; title: string; note: string; paras: string[] }
  | { t: "level"; n: 1 | 2 | 3; title: string; time: string; outcome: string }
  | { t: "flow"; caption: string; steps: { q: string; no: string }[]; end: { title: string; text: string } }
  | {
      t: "sequence";
      caption: string;
      lanes: { label: string; sub: string }[];
      msgs: { from: number; to: number; text: string; dashed?: boolean }[];
      band?: [number, number];
    }
  | { t: "tiers"; caption: string; rows: [string, string]; items: { name: string; a: string; b: string }[] }
  | { t: "path"; caption: string; stops: { name: string; text: string }[] }
  | { t: "compare"; caption: string; cols: { title: string; points: string[] }[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "code"; text: string }
  | { t: "qa"; items: { q: string; a: string }[] };

export interface Blog {
  slug: string;
  number: string;
  post: number;
  title: string;
  summary: string;
  date: string; // ISO
  readMinutes: number;
  author: string;
  role: string;
  tags: string[];
  levels: { n: 1 | 2 | 3; label: string; gain: string }[];
  blocks: Block[];
}
