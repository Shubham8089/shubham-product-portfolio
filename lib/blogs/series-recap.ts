import type { Blog } from "./types";

export const seriesRecap: Blog = {
  slug: "the-dx-decisions-a-pm-owns",
  number: "16",
  post: 16,
  title: "The developer experience decisions a PM owns",
  summary:
    "Every feature has two users: the person who clicks and the developer who connects. This is the map of the series, one decision per stop, with a link to the post behind each.",
  date: "2027-02-18",
  readMinutes: 8,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Developer experience", "Product management", "Integrations"],
  levels: [
    { n: 1, label: "The thesis", gain: "You can say in two sentences why DX is product ownership." },
    { n: 2, label: "The map", gain: "You can place every decision on the developer's path." },
    { n: 3, label: "The checklist", gain: "You can score your own product against the whole list." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Every feature has two users: the person who clicks and the developer who connects. The decisions that shape the second user's week are product decisions: access, pricing, scopes, auth, the first successful call, docs, webhooks, change policy, consent and data flows, and now agents. That is why I treat developer experience as product ownership.",
    },

    { t: "level", n: 1, title: "The thesis", time: "2 min", outcome: "You can say in two sentences why DX is product ownership." },
    { t: "h2", id: "thesis", text: "Two users, one owner" },
    {
      t: "p",
      text: "Vendors sell tooling for developer experience. Nobody tells the PM that it is their job. The decisions sit in the gap between engineering, docs and support, so they get made by whoever happens to be nearest. They deserve an owner, and the person who owns the product is the natural one.",
    },

    { t: "level", n: 2, title: "The map", time: "3 min", outcome: "You can place every decision on the developer's path." },
    { t: "h2", id: "map", text: "One decision per stop" },
    {
      t: "path",
      caption: "The series on one path",
      stops: [
        { name: "Access and pricing", text: "Decide who gets in and what it costs. Posts 2 and 3." },
        { name: "The first successful call", text: "Decides who stays. Docs organised by job help them get there. Posts 4, 5 and 8." },
        { name: "Auth and scopes", text: "Decide which review you face and when you can launch. Posts 1 and 11." },
        { name: "Webhooks and change policy", text: "Decide how well other systems hear from you, and whether they can trust you. Posts 6 and 10." },
        { name: "The integration path", text: "Decides who does the work: your team, the customer or a platform. Posts 7 and 13." },
        { name: "Consent and data flows", text: "Decide whether your integrations hold up under DPDP. Posts 9, 14 and 15." },
        { name: "Agents", text: "The next user on the same path. Post 12." },
      ],
    },

    { t: "level", n: 3, title: "The checklist", time: "3 min", outcome: "You can score your own product against the whole list." },
    { t: "h2", id: "checklist", text: "Which of these do you own today?" },
    {
      t: "table",
      head: ["Decision", "Question to ask", "Read"],
      rows: [
        ["Two users", "Who designed the second user's day?", "Every feature has two users"],
        ["Access and pricing", "Which endpoints are free on purpose?", "The API you open is a pricing decision"],
        ["The path", "Where does the developer's path start and end?", "DX in six stops"],
        ["Docs", "Is the navigation built on jobs?", "Organise docs by the job"],
        ["Webhooks", "Can a developer see, replay and trust an event?", "Webhooks are notifications for systems"],
        ["Integration path", "What is the default path, and who owns it?", "Native, API or Zapier"],
        ["First call", "How long until the first success?", "Time to first successful call"],
        ["Auth", "Which review is waiting at the end?", "The OAuth approval gate"],
        ["Change", "How do developers hear about changes?", "A breaking change is a broken promise"],
        ["Scopes", "Which scope would you cut?", "Scopes decide the review"],
        ["Agents", "What would confuse an agent today?", "Your next user is an agent"],
        ["Requests", "How does the team answer a custom request?", "Answer with a path"],
        ["Consent", "Where does a withdrawal go?", "Consent is an integration problem"],
        ["Consent record", "Could the record prove itself?", "A consent record must prove itself"],
        ["Personal data", "Which fields leave in each connector?", "Know what your connectors send"],
      ],
    },
    {
      t: "callout",
      title: "Try this",
      text: "Mark each row with a name, or with a blank. The blanks are the decisions nobody owns. Start with the one that sits closest to a developer's first call.",
    },
    {
      t: "p",
      text: "If you build a developer platform or integrations and want to compare notes, my messages are open.",
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Do I need to own all of them?", a: "No. Own the decision, not the build. A named owner for each row is the aim." },
        { q: "Where should I start?", a: "With the stop that is weakest in your product. The six stop audit will show you." },
        { q: "Is this only for platform companies?", a: "Any product that other software connects to has these decisions. Platform companies just feel them sooner." },
      ],
    },
  ],
};
