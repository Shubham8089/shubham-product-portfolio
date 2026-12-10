import type { Blog } from "./types";

export const timeToFirstCall: Blog = {
  slug: "time-to-first-successful-call",
  number: "08",
  post: 8,
  title: "Time to first successful call: the DX metric worth adding",
  summary:
    "Most dashboards show who signed up and who stayed. Few show how long a developer takes to get a first call working. Add it next to adoption, and know where the time goes.",
  date: "2027-01-21",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Developer experience", "Product metrics", "APIs"],
  levels: [
    { n: 1, label: "The metric", gain: "You can define time to first successful call in one sentence." },
    { n: 2, label: "Where time goes", gain: "You can name the five slow spots and the product decision behind each." },
    { n: 3, label: "Measure it", gain: "You can log the two moments and read the result." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Time to first successful call is how long it takes from the moment a developer asks for access to the moment their first call returns a good response. Adoption tells you who came. This tells you who got started. The gap between the two is where integrations stall, and the developer does not complain. They quietly stop trying.",
    },
    {
      t: "example",
      title: "Example: two developers, same product",
      note: "Made up to show the idea. Not real developers.",
      paras: [
        "One developer gets a key from a self serve page and pastes a sample from the quickstart. It works. She keeps going.",
        "Another needs approval. The email asks for a use case. Access comes after a few days, and the first call returns an error that does not say which field is missing. He opens a support ticket. The dashboard shows both as signed up. Only one is building.",
      ],
    },

    { t: "level", n: 1, title: "The metric", time: "3 min", outcome: "You can define time to first successful call in one sentence." },
    { t: "h2", id: "definition", text: "One sentence" },
    {
      t: "callout",
      title: "The definition",
      text: "The clock starts when a developer asks for access. It stops at their first successful response. Whatever sits between is your DX.",
    },
    {
      t: "p",
      text: "Be strict about two words. First means the earliest one for that account, not the average. Successful means a response that did something useful, not a call that returned without crashing.",
    },

    { t: "level", n: 2, title: "Where time goes", time: "4 min", outcome: "You can name the five slow spots and the product decision behind each." },
    { t: "h2", id: "slow-spots", text: "Five places the time goes" },
    {
      t: "path",
      caption: "The slow spots, in the order a developer hits them",
      stops: [
        { name: "Finding the right docs", text: "The PM decides whether the quickstart is public." },
        { name: "Getting keys", text: "The PM decides whether keys are self serve or approved." },
        { name: "Getting auth right", text: "The PM decides how clearly auth is explained and how forgiving it is." },
        { name: "Getting test data", text: "The PM decides whether a sandbox has sample data." },
        { name: "Reading the first error", text: "The PM decides whether errors say what to fix." },
      ],
    },
    {
      t: "table",
      head: ["Slow spot", "What it looks like", "The fix is a decision"],
      rows: [
        ["Docs", "Searching, then asking in chat", "Make the quickstart public"],
        ["Keys", "Waiting on a form", "Self serve for low risk access"],
        ["Auth", "Trial and error with tokens", "A worked example with the exact headers"],
        ["Test data", "An empty account, nothing to read", "Sample records in the sandbox"],
        ["First error", "A code with no hint", "Messages that name the field and the fix"],
      ],
    },

    { t: "level", n: 3, title: "Measure it", time: "4 min", outcome: "You can log the two moments and read the result." },
    { t: "h2", id: "measure", text: "Log two moments per account" },
    {
      t: "sequence",
      caption: "The two timestamps that make the metric",
      lanes: [
        { label: "Developer", sub: "the account" },
        { label: "Your product", sub: "records events" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Asks for access" },
        { from: 1, to: 1, text: "Log: access_requested at T1", dashed: true },
        { from: 0, to: 1, text: "2  First call that returns a good response" },
        { from: 1, to: 1, text: "Log: first_success at T2", dashed: true },
      ],
    },
    {
      t: "code",
      text: "time_to_first_success = first_success_at - access_requested_at\n\nRead it as a spread, not an average:\n  accounts that reached it quickly\n  accounts that reached it slowly\n  accounts that never reached it",
    },
    {
      t: "p",
      text: "The third group is the one that matters most. A developer who never makes a first successful call will not show up in an average, because they never produced a number. Count them separately.",
    },
    {
      t: "ul",
      items: [
        "**Put it next to adoption.** Adoption tells you who came. This tells you who got started.",
        "**Split by how they got access.** Self serve and approved accounts will have very different shapes.",
        "**Watch what comes after.** How many go on to a second successful call is a better signal of staying.",
      ],
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Check whether you record when access was requested and when the first call succeeded.",
        "Pick the slowest of the five spots and ask the owner what it would take to fix.",
        "Put the metric on the same page as adoption.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "What counts as successful?", a: "A response that returns real data or completes a real action. A call that returns nothing useful is not the finish line." },
        { q: "What if we do not log this today?", a: "Start with two event names and a timestamp. Even a rough version shows you where developers stall." },
        { q: "Is shorter always better?", a: "Mostly. If access needs a review for good reason, the metric still shows whether the review is the bottleneck." },
      ],
    },
  ],
};
