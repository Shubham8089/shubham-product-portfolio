import type { Blog } from "./types";

export const consentRecord: Blog = {
  slug: "a-consent-record-must-prove-itself",
  number: "14",
  post: 14,
  title: "A consent record must be able to prove itself",
  summary:
    "Under India's DPDP Act, the business has to prove notice was given and consent was taken. A record is only useful if other systems can read it and react to it. Three levels, from the burden to the schema.",
  date: "2027-02-11",
  readMinutes: 11,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["DPDP", "Data privacy", "APIs"],
  levels: [
    { n: 1, label: "The burden", gain: "You can state what a consent record has to prove." },
    { n: 2, label: "The record", gain: "You can list the six things a useful record holds." },
    { n: 3, label: "The contract", gain: "You can design how other systems check a record and hear about changes." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Could your product prove what a user agreed to, and when? Under India's DPDP Act, the business has to prove that notice was given and consent was taken. A consent record helps only if it holds the right facts and if other systems can read it and react to it. That means a record with the purpose, the notice version, the time and the channel, plus an API to check it and a webhook when it changes.",
    },
    {
      t: "callout",
      title: "A note on scope",
      text: "This is general information from a product point of view, not legal advice. Check the Act's wording on proof and your own obligations with counsel. I built a small side project to learn this space, and the points below come from that learning.",
    },
    {
      t: "example",
      title: "Example: a user asks what they agreed to",
      note: "Made up to show the idea. Not a real company.",
      paras: [
        "A person writes in and asks what they agreed to when they signed up last year. Support finds a row that says 'consent: yes'. It has no date, no purpose and no version of the notice.",
        "The team cannot say what the person was shown. They cannot say whether the consent covered email or only the service itself. The record said yes. It could not prove anything.",
      ],
    },

    { t: "level", n: 1, title: "The burden", time: "3 min", outcome: "You can state what a consent record has to prove." },
    { t: "h2", id: "burden", text: "The business has to prove it" },
    {
      t: "compare",
      caption: "Two things to be able to show",
      cols: [
        { title: "Notice was given", points: ["What the person was shown", "Which version of the notice", "In which language", "Before or when consent was asked"] },
        { title: "Consent was taken", points: ["By a clear action", "For a stated purpose", "At a known time", "Through a known channel"] },
      ],
    },
    {
      t: "p",
      text: "A bare yes or no does neither. It tells you the answer and hides everything that makes the answer believable.",
    },

    { t: "level", n: 2, title: "The record", time: "4 min", outcome: "You can list the six things a useful record holds." },
    { t: "h2", id: "record", text: "What a useful record holds" },
    {
      t: "tiers",
      caption: "Six fields, in the order you would be asked for them",
      rows: ["What it holds", "Why it matters"],
      items: [
        { name: "Who", a: "The person, by a stable ID.", b: "So the record is about someone." },
        { name: "Which purpose", a: "The specific use, such as a newsletter.", b: "Consent is for a purpose, not in general." },
        { name: "Notice version", a: "Which notice they were shown.", b: "So you can show what they saw." },
        { name: "When", a: "The time the decision was made.", b: "So the order of events is clear." },
        { name: "Which channel", a: "Web form, app, email link and so on.", b: "So you can see where it came from." },
        { name: "Withdrawn or not", a: "The current state, with its own time.", b: "So a later no is as visible as the first yes." },
      ],
    },
    {
      t: "code",
      text: "{\n  \"person_id\": \"p_2041\",\n  \"purpose\": \"newsletter\",\n  \"notice_version\": \"v3\",\n  \"language\": \"mr\",\n  \"channel\": \"web_form\",\n  \"granted\": true,\n  \"decided_at\": \"2027-02-11T09:30:00+05:30\",\n  \"withdrawn_at\": null\n}",
    },
    {
      t: "p",
      text: "Treat the record as append only. A withdrawal is a new entry, not an edit to the old one. That keeps the history honest and makes both events provable.",
    },

    { t: "level", n: 3, title: "The contract", time: "4 min", outcome: "You can design how other systems check a record and hear about changes." },
    { t: "h2", id: "contract", text: "Other systems should check it" },
    {
      t: "p",
      text: "A record that sits in one database is a filing cabinet. It becomes useful when other systems can ask it a question and be told when the answer changes.",
    },
    {
      t: "sequence",
      caption: "Check before acting, listen for changes",
      lanes: [
        { label: "Email tool", sub: "wants to send" },
        { label: "Consent store", sub: "the record" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  API: is this person granted for newsletter?" },
        { from: 1, to: 0, text: "2  Yes, notice v3, decided on this date", dashed: true },
        { from: 1, to: 0, text: "3  Webhook: consent withdrawn for this person", dashed: true },
        { from: 0, to: 1, text: "4  200 OK, stopped sending" },
      ],
    },
    {
      t: "table",
      head: ["Need", "Mechanism", "Why"],
      rows: [
        ["Check before acting", "API", "A system asks at the moment it is about to use the data"],
        ["Hear about a change", "Webhook", "A withdrawal reaches every listener without anyone polling"],
        ["Prove it later", "Append only history", "The record shows what was true when, not only what is true now"],
      ],
    },
    {
      t: "callout",
      title: "Compliance as a DX question",
      text: "Once you design consent as an API and an event, it stops being a legal checkbox and becomes a developer experience question: can the next system read it, trust it and react to it?",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Pick one consent field in your product.",
        "Ask whether you could prove what the person agreed to, and when.",
        "List which of the six fields are missing from the record today.",
        "Check how a second system would learn about a withdrawal.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is a timestamp enough?", a: "It is one of six facts. Without the notice version and the purpose, a time proves only that something happened." },
        { q: "Should a withdrawal overwrite the grant?", a: "Prefer a new entry. The history is what lets you prove both events later." },
        { q: "Who checks the Act's wording?", a: "Counsel. This post describes the product shape, not the legal test." },
      ],
    },
  ],
};
