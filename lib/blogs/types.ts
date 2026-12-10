export type Block =
  | { t: "h2"; id: string; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "callout"; title: string; text: string }
  | { t: "example"; title: string; note: string; paras: string[] }
  | { t: "level"; n: 1 | 2 | 3; title: string; time: string; outcome: string }
  | { t: "diagram"; id: "gate" | "sequence" | "ladder" }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "code"; text: string }
  | { t: "qa"; items: { q: string; a: string }[] };

export interface Blog {
  slug: string;
  number: string;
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
