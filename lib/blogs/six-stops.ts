import type { Blog } from "./types";

export const sixStops: Blog = {
  slug: "developer-experience-in-six-stops",
  number: "04",
  post: 4,
  title: "What developer experience means, in one journey",
  summary:
    "If your product has an API, you already have a developer experience. The real question is whether anyone owns it. Here it is as one path with six stops and a product decision behind each.",
  date: "2027-01-07",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Developer experience", "Product management", "APIs"],
  levels: [
    { n: 1, label: "The path", gain: "You can say where developer experience starts and ends in your product." },
    { n: 2, label: "The decisions", gain: "You can name the product decision behind each stop." },
    { n: 3, label: "The audit", gain: "You can walk the path yourself and find the weakest stop." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Developer experience, or DX, is the path a developer takes with your product. It has six stops: find, get access, first success, build, go live and stay live. Every stop has a product decision behind it. If nobody owns those decisions, DX is whatever the team happened to build.",
    },
    {
      t: "p",
      text: "This post is the map for the rest of the series. Later posts go deep on one stop each.",
    },
    {
      t: "example",
      title: "Example: one developer, one afternoon",
      note: "Made up to show the idea. Not a real person.",
      paras: [
        "A developer at a customer is asked to connect your product to their billing tool. They search, land on your docs and find a quickstart. They need a key, so they fill in a form. The key arrives the next morning.",
        "The first call returns an error that says only 'invalid request'. They read the docs again, find the missing field and succeed. Two weeks later, a field is renamed without notice and their sync stops. Six stops, six chances to leave, and each one was somebody's decision.",
      ],
    },

    { t: "level", n: 1, title: "The path", time: "3 min", outcome: "You can say where developer experience starts and ends in your product." },
    { t: "h2", id: "the-path", text: "Six stops" },
    {
      t: "path",
      caption: "The developer's path, and the decision behind each stop",
      stops: [
        { name: "Find", text: "They reach your docs without booking a sales call. The PM decides what stays public." },
        { name: "Get access", text: "Keys come through self serve, a form or an approval. The PM decides who waits and why." },
        { name: "First success", text: "The first call works or it does not. This is where they decide to stay." },
        { name: "Build", text: "Clear docs, useful errors and webhooks help them finish the job." },
        { name: "Go live", text: "A review stands between test and production. The PM decides what it checks." },
        { name: "Stay live", text: "When you change something, they hear about it before it breaks their work." },
      ],
    },
    {
      t: "callout",
      title: "Where it starts and ends",
      text: "It starts the moment someone outside your team looks for a way to use your product from code. It ends when they stop depending on it. That is a long stretch, and most of it happens without you in the room.",
    },

    { t: "level", n: 2, title: "The decisions", time: "4 min", outcome: "You can name the product decision behind each stop." },
    { t: "h2", id: "decisions", text: "The product decision at each stop" },
    {
      t: "table",
      head: ["Stop", "The decision", "A question to ask"],
      rows: [
        ["Find", "What is public: docs, pricing, a sandbox", "Can a developer read your docs without an account?"],
        ["Get access", "Who gets a key, and how fast", "Who waits, and who decided they should?"],
        ["First success", "What the first call looks like", "How long until a stranger gets a good response?"],
        ["Build", "Docs, errors, webhooks, limits", "Does an error message say what to fix?"],
        ["Go live", "What the review checks", "What blocks an approval most often?"],
        ["Stay live", "How changes are announced", "How does a developer hear about a change?"],
      ],
    },
    {
      t: "p",
      text: "Notice that none of these is a technical choice. A fast key is a policy. A clear error is a copy decision. A review is a gate with a rule. They need an owner, and the person who owns the product usually owns them best.",
    },

    { t: "level", n: 3, title: "The audit", time: "4 min", outcome: "You can walk the path yourself and find the weakest stop." },
    { t: "h2", id: "audit", text: "Walk it yourself" },
    {
      t: "p",
      text: "The quickest audit is to pretend to be a stranger. Use a fresh email, no help, and write down every point where you hesitate. Then look at the signals your product already records.",
    },
    {
      t: "flow",
      caption: "Finding the weakest stop",
      steps: [
        { q: "Can a stranger find your docs and read a quickstart without talking to anyone?", no: "Stop 1 is weak. Fix what is public before anything else." },
        { q: "Can they get a key the same day?", no: "Stop 2 is weak. Find where the request waits and who owns it." },
        { q: "Does the first call work from the quickstart alone?", no: "Stop 3 is weak. This is where most developers leave." },
        { q: "Do errors say what to fix?", no: "Stop 4 is weak. Rewrite the top five errors first." },
        { q: "Do they know what the go live review checks?", no: "Stop 5 is weak. Publish the checklist." },
      ],
      end: { title: "Check stop six.", text: "Look at your last change. Did every developer hear about it before it shipped?" },
    },
    {
      t: "table",
      head: ["Stop", "A signal you may already have"],
      rows: [
        ["Find", "Docs page views, searches with no result"],
        ["Get access", "Time from request to approved key"],
        ["First success", "Time from key to first successful call"],
        ["Build", "Most common error responses"],
        ["Go live", "Apps waiting on review, and for how long"],
        ["Stay live", "Failed calls after a change ships"],
      ],
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Walk the six stops as a stranger and note where you hesitated.",
        "Write the name of the person who owns each stop. A blank is the finding.",
        "Pick the weakest stop and read the matching post in this series.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is DX only about public APIs?", a: "No. Partner APIs, private APIs and webhooks have the same path. The stops can look different, but the developer is still there." },
        { q: "Who owns DX in most companies?", a: "Usually nobody and everybody. Engineering owns the build, docs own the writing, support owns the questions. The decisions between them need a product owner." },
        { q: "Where should I start?", a: "At first success. It is the stop where most developers decide to stay or leave, and the quickest to measure." },
      ],
    },
  ],
};
