import type { Blog } from "./types";

export const twoUsers: Blog = {
  slug: "every-feature-has-two-users",
  number: "02",
  post: 2,
  title: "Every feature you ship has two users",
  summary:
    "You design the click with research and reviews. The connect goes to whoever codes it that week, with less context than you. A short playbook for the second user, in three levels.",
  date: "2026-12-17",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Developer experience", "Product management", "APIs"],
  levels: [
    { n: 1, label: "The idea", gain: "You can name both users of any feature and see which one you have not designed for." },
    { n: 2, label: "The six calls", gain: "You know which decisions shape the developer's day, and which are yours." },
    { n: 3, label: "The playbook", gain: "You can write one page that gives the connecting developer your context." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Any feature that other software can connect to has two users. One is the person who clicks. The other is the developer who connects. You probably designed for the first with research, reviews and a prototype. The second got a ticket.",
    },
    {
      t: "p",
      text: "The fix is small. Give the developer who connects a short playbook with the context you already have. It takes an hour to write and removes most of the guessing.",
    },
    {
      t: "example",
      title: "Example: a reporting feature",
      note: "Made up to show the idea. Not a real team.",
      paras: [
        "A PM ships an export for monthly reports. The button, the loading state and the success message were all tested with users. It feels finished.",
        "A customer wants the same report to land in their own dashboard every month. Their developer opens the API docs and finds the export endpoint. It works, but it returns everything, there is no filter, and the plan page does not say whether API exports count against a limit. The developer writes to support. Support asks the PM. The PM did not decide any of it. It was decided by whoever built the endpoint.",
      ],
    },

    { t: "level", n: 1, title: "The idea", time: "3 min", outcome: "You can name both users of any feature and see which one you have not designed for." },
    { t: "h2", id: "two-users", text: "Two users, two kinds of attention" },
    {
      t: "p",
      text: "The person who clicks gets a lot from you. Interviews, flows, copy, edge cases. The developer who connects usually gets whatever the engineer building the endpoint thought was reasonable that week. That is not a criticism of engineers. It is a gap in who owns the decision.",
    },
    {
      t: "compare",
      caption: "Same feature, two users",
      cols: [
        {
          title: "The person who clicks",
          points: ["You design it with research", "Sees screens, copy and errors in plain words", "Has support and onboarding", "Judged on whether the task got done"],
        },
        {
          title: "The developer who connects",
          points: ["Whoever codes it that week", "Sees docs, endpoints and error codes", "Has less context than you", "Judged on whether the first call worked"],
        },
      ],
    },
    {
      t: "callout",
      title: "The test",
      text: "Pick one feature that has an API. Ask: who decided what the endpoint returns, what it costs and how it fails? If the answer is a name that is not yours, you have found a decision you handed off.",
    },

    { t: "level", n: 2, title: "The six calls", time: "4 min", outcome: "You know which decisions shape the developer's day, and which of them are yours." },
    { t: "h2", id: "six-calls", text: "Six calls are yours" },
    {
      t: "p",
      text: "These are the decisions that decide whether a developer has a good week or a bad one. All six are product decisions. Most teams treat them as implementation detail.",
    },
    {
      t: "path",
      caption: "The six calls, in the order a developer meets them",
      stops: [
        { name: "Access", text: "Who can get a key, and how long they wait." },
        { name: "Pricing", text: "What the plan allows, and what counts as usage." },
        { name: "Scopes", text: "Which permissions exist, and which one a developer should ask for." },
        { name: "Auth", text: "How a developer proves who they are, and what a reviewer will check." },
        { name: "First call", text: "What the first successful call looks like, and how long it takes to reach." },
        { name: "Changes", text: "How a change in your product reaches the people who built on it." },
      ],
    },
    { t: "h3", text: "Where each call goes wrong" },
    {
      t: "table",
      head: ["Call", "How it goes wrong", "What it looks like to the developer"],
      rows: [
        ["Access", "Keys need an approval nobody owns", "A form that disappears for a week"],
        ["Pricing", "Limits are not written down", "A surprise after launch"],
        ["Scopes", "One broad permission for everything", "A heavier review than the feature needs"],
        ["Auth", "Docs describe the happy path only", "A token error with no next step"],
        ["First call", "No sample data in the sandbox", "A working call that returns nothing useful"],
        ["Changes", "Fields change without notice", "An integration that breaks in production"],
      ],
    },

    { t: "level", n: 3, title: "The playbook", time: "4 min", outcome: "You can write one page that gives the connecting developer your context." },
    { t: "h2", id: "playbook", text: "Write the playbook for the second user" },
    {
      t: "p",
      text: "A playbook is one page, kept next to the spec. It answers what the developer would ask you if you were sitting next to them. Four sections cover most of it.",
    },
    {
      t: "sequence",
      caption: "Without a playbook, the answer travels through three people",
      lanes: [
        { label: "Developer", sub: "connecting" },
        { label: "Support", sub: "first reply" },
        { label: "PM", sub: "the decision" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Does the plan allow this call?" },
        { from: 1, to: 2, text: "2  Support asks the PM" },
        { from: 2, to: 1, text: "3  The PM looks it up", dashed: true },
        { from: 1, to: 0, text: "4  Answer arrives days later", dashed: true },
      ],
    },
    { t: "p", text: "With a playbook, step 1 ends at the page. Here is the structure I would use." },
    {
      t: "code",
      text: "Who the customer is: {role, size, what they want to automate}\nWhat the plan allows: {limits, what counts as usage, what is gated}\nWhich approval waits at the end: {who reviews, what they ask for}\nWhat a good first call looks like: {endpoint, sample request, expected response}\nWhere to ask: {one named place}",
    },
    {
      t: "ul",
      items: [
        "**Keep it to one page.** If it needs two, you have found a decision you have not made yet.",
        "**Write it before the build starts.** It is cheapest to find a gap in a document than in production.",
        "**Review it with the developer.** The first question they ask that the page does not answer is your next edit.",
      ],
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Pick one feature with an API and name its second user.",
        "Go through the six calls and write who made each one.",
        "Add one line to your next spec, for the developer who connects.",
        "Show the developer the line and ask what is still missing.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is this only for API products?", a: "No. Any feature that another system can reach has a second user, whether that is an API, a webhook, an import or an integration." },
        { q: "Should the PM write the playbook alone?", a: "Start the draft yourself, then ask the developer who built the endpoint to correct it. The corrections are the useful part." },
        { q: "What if we do not know the answer to one of the lines?", a: "Write the question on the page. An honest gap beats a guess, and it tells you what to decide next." },
      ],
    },
    {
      t: "callout",
      title: "Series",
      text: "This is the anchor post of the series. Every later post takes one of the six calls and goes deeper.",
    },
  ],
};
