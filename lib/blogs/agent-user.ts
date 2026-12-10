import type { Blog } from "./types";

export const agentUser: Blog = {
  slug: "your-next-user-is-an-agent",
  number: "12",
  post: 12,
  title: "Your next user is an agent",
  summary:
    "AI agents now call APIs on a person's behalf. They read your docs, pick an endpoint and act, with even less context than a developer. Agent experience builds on developer experience.",
  date: "2027-02-04",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["AI agents", "Developer experience", "APIs"],
  levels: [
    { n: 1, label: "The new user", gain: "You can explain what an agent needs that a developer already needed." },
    { n: 2, label: "The basics", gain: "You can check your API against four agent ready basics." },
    { n: 3, label: "The tool", gain: "You can decide what an agent connection to your product should be allowed to do." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Your next API user might be an AI agent. It reads your docs, picks an endpoint and acts on a person's behalf. It has even less context than a developer, and it cannot ask your support team what an error means. So the basics matter more: docs a machine can read, errors that say what to fix, auth with narrow scopes, and retries that do not create duplicates.",
    },
    {
      t: "p",
      text: "Agent experience, or AX, is not a new discipline. It is developer experience with a less forgiving reader.",
    },
    {
      t: "example",
      title: "Example: an agent books a meeting",
      note: "Made up to show the idea. Not a real product.",
      paras: [
        "A person asks an assistant to move a meeting. The assistant finds the calendar API and sees two endpoints that look similar, one to update an event and one to replace it. The docs do not say the difference.",
        "It picks one, the call fails with a generic error, and it retries. The retry creates a duplicate. A developer would have asked a colleague. The agent just guessed twice.",
      ],
    },

    { t: "level", n: 1, title: "The new user", time: "3 min", outcome: "You can explain what an agent needs that a developer already needed." },
    { t: "h2", id: "agent-user", text: "The same path, a less forgiving traveller" },
    {
      t: "compare",
      caption: "What each reader has to work with",
      cols: [
        { title: "A developer", points: ["Reads docs and asks a colleague", "Opens a support ticket", "Tests in a sandbox and learns", "Builds once, maintains for years"] },
        { title: "An agent", points: ["Reads docs and acts on the first reading", "Cannot ask anyone", "May try a call and retry on failure", "Acts for a person, often unseen"] },
      ],
    },
    {
      t: "path",
      caption: "The same six stops, now walked by an agent",
      stops: [
        { name: "Find", text: "Can it reach your docs and spec without a login?" },
        { name: "Get access", text: "Can a person grant narrow access without a form that needs a human on your side?" },
        { name: "First success", text: "Does the first call have one obvious endpoint?" },
        { name: "Build", text: "Do errors say what to fix in a way a machine can read?" },
        { name: "Go live", text: "Does the review cover what an agent might do?" },
        { name: "Stay live", text: "Do changes arrive in a form an agent can notice?" },
      ],
    },

    { t: "level", n: 2, title: "The basics", time: "4 min", outcome: "You can check your API against four agent ready basics." },
    { t: "h2", id: "basics", text: "Four basics that matter more" },
    {
      t: "table",
      head: ["Basic", "What it means", "How to check it"],
      rows: [
        ["Docs a machine can read", "An OpenAPI spec that matches the real API", "Can a tool load the spec and call an endpoint with it?"],
        ["Errors that say what to fix", "A code, a message and the field at fault", "Does the top error tell you what to change next?"],
        ["Narrow scopes", "Access limited to the task the person asked for", "Can a person grant only what the agent needs?"],
        ["Retries that do not duplicate", "Safe repeats, usually with an idempotency key", "What happens if the same create call arrives twice?"],
      ],
    },
    {
      t: "callout",
      title: "Why retries matter most",
      text: "A developer notices a duplicate and fixes it. An agent may not notice at all. A safe retry is one of the cheapest kindnesses you can build for either of them.",
    },

    { t: "level", n: 3, title: "The tool", time: "4 min", outcome: "You can decide what an agent connection to your product should be allowed to do." },
    { t: "h2", id: "tool", text: "A tool someone has to design" },
    {
      t: "p",
      text: "Protocols like MCP let an agent connect to your product as a tool. The protocol is plumbing. Someone still has to decide what that tool can do, and that is a product call.",
    },
    {
      t: "sequence",
      caption: "An agent using your product as a tool",
      lanes: [
        { label: "Person", sub: "asks for something" },
        { label: "Agent", sub: "plans and calls" },
        { label: "Your product", sub: "exposed as a tool" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Ask for a task in plain words" },
        { from: 1, to: 2, text: "2  Find the tool, read what it can do" },
        { from: 1, to: 2, text: "3  Call it with narrow access" },
        { from: 2, to: 1, text: "4  Result, or an error that says what to fix", dashed: true },
        { from: 1, to: 0, text: "5  Report back, and ask before anything risky", dashed: true },
      ],
    },
    {
      t: "flow",
      caption: "Should the agent be allowed to do this?",
      steps: [
        { q: "Is it read only?", no: "Writes need a person to confirm, or a narrow scope and a log." },
        { q: "Can it be undone?", no: "Keep it out of the agent's tool, or require a confirmation step." },
      ],
      end: { title: "Expose it.", text: "Log it, rate limit it and name it clearly, so the agent picks the right one." },
    },
    {
      t: "p",
      text: "The decisions stay the same as before: who gets access, what it can touch, what it costs and how changes reach it. The reader got faster and less patient.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Check whether your OpenAPI spec matches the live API.",
        "Read your top five errors as if you could not ask anyone.",
        "Find one create endpoint and ask what happens if it is called twice.",
        "Ask which part of your API would confuse an agent today.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Do I need a new API for agents?", a: "Usually not. You need the one you have to be clearer. An agent facing tool can be a thin layer on top." },
        { q: "Is MCP required?", a: "No. It is one way to expose your product as a tool. The basics above matter whether or not you ship one." },
        { q: "Who is accountable when an agent calls it?", a: "The person who granted access, within the scope they gave. That is one more reason to keep scopes narrow." },
      ],
    },
  ],
};
