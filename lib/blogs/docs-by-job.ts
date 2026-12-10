import type { Blog } from "./types";

export const docsByJob: Blog = {
  slug: "organise-developer-docs-by-the-job",
  number: "05",
  post: 5,
  title: "Organise developer docs by the job, not the endpoint",
  summary:
    "Most API docs follow the way the team built the API. Developers arrive with a task. Organise the docs around the jobs they come to do, and decide a short list of things before the steps.",
  date: "2027-01-12",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Documentation", "Developer experience", "Integrations"],
  levels: [
    { n: 1, label: "Jobs, not endpoints", gain: "You can tell whether your docs are built around the team or around the developer." },
    { n: 2, label: "The job page", gain: "You can use a three part template to write any job page." },
    { n: 3, label: "Decide first", gain: "You know the six things to settle before you write a single step." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Most API docs open with a list of endpoints, because that is how the API was built. Developers do not arrive with an endpoint in mind. They arrive with a task: create a record, sync data, get told when something changes. Organise the docs by those jobs, and keep the endpoint reference as a place to look things up.",
    },
    {
      t: "example",
      title: "Example: a developer with a task",
      note: "Made up to show the idea. Not a real developer.",
      paras: [
        "A developer is asked to make new customers in a billing tool appear in a CRM. They open the docs and see forty endpoints grouped by resource. They do not know which ones to combine, so they read for an hour and write a rough plan.",
        "A job page called 'Sync customers to a CRM' would have shown the order of calls, the auth needed first, and what a finished sync looks like. They would have started in ten minutes.",
      ],
    },

    { t: "level", n: 1, title: "Jobs, not endpoints", time: "3 min", outcome: "You can tell whether your docs are built around the team or around the developer." },
    { t: "h2", id: "task", text: "Developers arrive with a task" },
    {
      t: "compare",
      caption: "Two ways to open the navigation",
      cols: [
        { title: "By endpoint", points: ["Customers", "Invoices", "Payments", "Webhooks", "Mirrors how the code is organised"] },
        { title: "By job", points: ["Create a record", "Sync data", "Get told when something changes", "Mirrors what the developer wants to do"] },
      ],
    },
    {
      t: "callout",
      title: "A quick test",
      text: "Read your navigation aloud. If every item is a noun from your database, your docs are organised for your team. If most items start with a verb, they are organised for the developer.",
    },

    { t: "level", n: 2, title: "The job page", time: "4 min", outcome: "You can use a three part template to write any job page." },
    { t: "h2", id: "job-page", text: "A job page covers three things" },
    {
      t: "path",
      caption: "Every job page, top to bottom",
      stops: [
        { name: "What you need first", text: "Account, key, scopes and any setup. Everything the developer should have before step one." },
        { name: "The steps", text: "In order, with a request and a response for each. Short enough to follow without scrolling away." },
        { name: "What success looks like", text: "The final state, a sample response and how to check it worked." },
      ],
    },
    {
      t: "sequence",
      caption: "Example job: get told when something changes",
      lanes: [
        { label: "Your app", sub: "the developer" },
        { label: "The product", sub: "API and events" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Register a webhook address" },
        { from: 1, to: 0, text: "2  Send a test event", dashed: true },
        { from: 0, to: 1, text: "3  Reply 200 to confirm" },
        { from: 1, to: 0, text: "4  Send real events as they happen", dashed: true },
      ],
    },
    {
      t: "p",
      text: "Notice what this page does not do. It does not explain every field on every event. That lives in the reference. The job page answers one question: how do I get this done?",
    },

    { t: "level", n: 3, title: "Decide first", time: "4 min", outcome: "You know the six things to settle before you write a single step." },
    { t: "h2", id: "decide-first", text: "Decide these before the steps" },
    {
      t: "p",
      text: "The steps are the easy part to write. They turn out wrong when a decision underneath them is missing. Settle these six first, and every job page can point at the same answers.",
    },
    {
      t: "table",
      head: ["Decide", "Why it matters", "A question to ask"],
      rows: [
        ["Auth", "Every job starts here", "Which method does a new developer use first?"],
        ["Sandbox", "Where they try things safely", "Is there test data, or an empty account?"],
        ["Scopes", "What the app may touch", "Which scope does each job need, and no more?"],
        ["Webhooks or polling", "How they hear about changes", "Which one do we recommend and why?"],
        ["Limits", "What happens at volume", "Where are the limits written down?"],
        ["Support", "Where to go when stuck", "Is there one named place to ask?"],
      ],
    },
    {
      t: "ul",
      items: [
        "**Write each decision once** and link to it from every job page. If two pages disagree, developers will find out.",
        "**Pick the first three jobs** from real questions: support tickets, sales calls and what developers ask in the first week.",
        "**Keep the reference.** Jobs do not replace it. They sit in front of it.",
      ],
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Write the first three jobs a developer comes to do with your product.",
        "Check whether your navigation matches them.",
        "Pick one job and write its page with the three part template.",
        "Ask a developer who did not build it to follow the page cold.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Do I throw away the endpoint reference?", a: "No. Keep it as the place developers look things up. Add the job pages in front of it." },
        { q: "How do I find the real jobs?", a: "Read support tickets, ask sales which integrations come up, and watch what developers ask in the first week." },
        { q: "How many job pages do I need?", a: "Start with three. If they get traffic, add more. If they do not, your list is wrong, not your page." },
      ],
    },
  ],
};
