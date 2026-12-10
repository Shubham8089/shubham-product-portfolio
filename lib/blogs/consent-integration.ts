import type { Blog } from "./types";

export const consentIntegration: Blog = {
  slug: "consent-is-an-integration-problem",
  number: "09",
  post: 9,
  title: "Consent is an integration problem, not a checkbox",
  summary:
    "Under India's DPDP Act, people can withdraw consent, and a withdrawal has to reach every connected tool. Treat consent as something your systems act on. Three levels, from the idea to a map you can fill in.",
  date: "2027-01-25",
  readMinutes: 11,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["DPDP", "Data privacy", "Integrations"],
  levels: [
    { n: 1, label: "The problem", gain: "You can explain why a withdrawal is an integration task, not a form task." },
    { n: 2, label: "The fan out", gain: "You can trace one withdrawal through the tools that hold the data." },
    { n: 3, label: "The map", gain: "You can fill in a consent flow map for your own product." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Most teams treat consent as a checkbox on a sign up form. Under India's DPDP Act, people can withdraw consent, and withdrawing should be as easy as giving it. By the time someone withdraws, their data has already moved into your CRM, email tool and analytics. So consent becomes an integration problem: every connected system has to hear about the change.",
    },
    {
      t: "callout",
      title: "A note on scope",
      text: "This is general information from a product point of view, not legal advice. Check the Act's text and your obligations with counsel before you rely on any of it.",
    },
    {
      t: "example",
      title: "Example: a newsletter sign up",
      note: "Made up to show the idea. Not a real company.",
      paras: [
        "A person signs up for a newsletter from a landing page. The form writes a row in the CRM. A sync copies the email to the email tool and the analytics tool. A sales rep adds a note.",
        "Months later the person withdraws consent from a settings page. The CRM row is updated. The email tool still has the address, because nothing told it. The next campaign goes out. The checkbox did its job. The integrations did not.",
      ],
    },

    { t: "level", n: 1, title: "The problem", time: "3 min", outcome: "You can explain why a withdrawal is an integration task, not a form task." },
    { t: "h2", id: "withdrawal", text: "A person can withdraw" },
    {
      t: "compare",
      caption: "Giving and withdrawing",
      cols: [
        { title: "Giving consent", points: ["One screen, one action", "Happens at the edge of your product", "Easy to design and test"] },
        { title: "Withdrawing consent", points: ["Should be just as easy", "Happens later, anywhere", "Has to reach every system holding the data"] },
      ],
    },
    {
      t: "p",
      text: "The first half is a form. The second half is a distributed system. If you only design the form, you have built half of consent.",
    },

    { t: "level", n: 2, title: "The fan out", time: "4 min", outcome: "You can trace one withdrawal through the tools that hold the data." },
    { t: "h2", id: "fan-out", text: "By then the data sits in other tools" },
    {
      t: "p",
      text: "Processing has to stop in those other tools too, including at your processors. That is the part that needs engineering, because each tool has its own way to hear about a change.",
    },
    {
      t: "sequence",
      caption: "One withdrawal, three systems",
      lanes: [
        { label: "Your product", sub: "where consent lives" },
        { label: "CRM", sub: "holds the data" },
        { label: "Email tool", sub: "holds the data" },
        { label: "Analytics", sub: "holds the data" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  API: mark withdrawn" },
        { from: 0, to: 2, text: "2  Webhook: stop" },
        { from: 0, to: 3, text: "3  Manual task, unscheduled", dashed: true },
      ],
    },
    {
      t: "tiers",
      caption: "Three ways a system can hear about a withdrawal",
      rows: ["How it works", "Risk"],
      items: [
        { name: "Manual task", a: "A person does it by hand from a list.", b: "Slow, easy to forget, hard to prove." },
        { name: "Webhook", a: "Your product pushes the change as it happens.", b: "Needs a receiver and retries on failure." },
        { name: "API", a: "The tool is told directly, or asks you for the current state.", b: "Needs an integration that is kept up to date." },
      ],
    },

    { t: "level", n: 3, title: "The map", time: "4 min", outcome: "You can fill in a consent flow map for your own product." },
    { t: "h2", id: "map", text: "Ask three things of every system" },
    {
      t: "ol",
      items: [
        "Where is consent stored?",
        "Which systems receive personal data from it?",
        "How does a withdrawal reach each one?",
      ],
    },
    {
      t: "table",
      head: ["System", "Holds what data", "How it hears about a withdrawal", "Owner"],
      rows: [
        ["Consent store", "The consent record itself", "It is the source of truth", "Product"],
        ["CRM", "Contact and activity data", "API", "Sales ops"],
        ["Email tool", "Address and campaign history", "Webhook", "Marketing"],
        ["Analytics", "Identifiers and events", "Manual task", "Data"],
      ],
    },
    {
      t: "flow",
      caption: "Is a system covered?",
      steps: [
        { q: "Does it receive personal data from your product?", no: "Out of scope for this map. Note it and move on." },
        { q: "Is there a named owner?", no: "Assign one. Nobody owns a withdrawal that nobody owns." },
        { q: "Does it hear about a withdrawal without a person doing something?", no: "It is a manual task. Decide whether that is acceptable and who is on the hook." },
      ],
      end: { title: "Covered.", text: "Note how you would prove it: a log entry, a delivery record or a ticket." },
    },
    {
      t: "p",
      text: "Do this once for your product. The blank cells are the finding. The system in the last row with a manual task is probably the one that still holds data after a withdrawal.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Map where personal data flows from your product. Start with the tools your sales and marketing teams use.",
        "For each system, write how a withdrawal reaches it.",
        "Ask which tool would still hold data after a withdrawal, and take that list to counsel.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is a checkbox not enough?", a: "A checkbox records a yes. It does not carry a later no to the tools that already have the data." },
        { q: "Does this apply to processors?", a: "Processing has to stop at your processors too. That is a point to confirm with counsel for your own setup." },
        { q: "Where do I start?", a: "With the one tool that receives the most personal data from your product, and a single withdrawal you can trace end to end." },
      ],
    },
  ],
};
