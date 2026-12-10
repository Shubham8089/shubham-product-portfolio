import type { Blog } from "./types";

export const apiAccessIsPricing: Blog = {
  slug: "api-access-is-a-pricing-decision",
  number: "03",
  post: 3,
  title: "The API you open is a pricing decision",
  summary:
    "In a seat based product, an open API can let one connected system do the work of many users. Decide API access with the same care as your pricing page, in three levels.",
  date: "2027-01-05",
  readMinutes: 11,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["API", "Pricing", "Developer experience"],
  levels: [
    { n: 1, label: "The link", gain: "You can explain why an endpoint list is part of your packaging." },
    { n: 2, label: "Five models", gain: "You can compare the common ways to package API access and their cost to a developer." },
    { n: 3, label: "The review", gain: "You can review each endpoint with three questions and write the answer down." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Which endpoints you open, and on which plan, shapes your revenue as much as the pricing page does. In a seat based product, a write API can let one connected system do the work of many users. So the endpoint list is part of your packaging, and the PM who owns pricing should own it too.",
    },
    {
      t: "example",
      title: "Example: a seat based tool",
      note: "Made up to show the idea. Not a real company.",
      paras: [
        "A team tool sells by seat. Ten people on a plan, ten seats. The product also has an API with full read and write, free on every plan.",
        "A customer connects an automation platform. One service account now creates records for the whole sales team. Nobody else needs a seat. Usage grew, the bill did not, and the customer is happy. The PM only noticed when the sales team asked why seat growth had slowed.",
      ],
    },

    { t: "level", n: 1, title: "The link", time: "3 min", outcome: "You can explain why an endpoint list is part of your packaging." },
    { t: "h2", id: "seats", text: "One API, many seats" },
    {
      t: "p",
      text: "A seat is a person who logs in. An API call has no person. If the value of your product comes from what is done in it, a connected system can do that work without taking a seat. That is not always a problem. Sometimes it is exactly the growth you want. The mistake is not deciding.",
    },
    {
      t: "compare",
      caption: "Where the value lands",
      cols: [
        { title: "Seat based plan", points: ["Many users, each with a login", "Value tracks headcount", "Revenue grows when the team grows"] },
        { title: "Open API", points: ["One connected system", "Value tracks the work done", "Revenue stays flat unless you price the access"] },
      ],
    },
    {
      t: "callout",
      title: "The shift",
      text: "Stop asking what the API can do. Start asking who the API is for, and which seat it replaces.",
    },

    { t: "level", n: 2, title: "Five models", time: "4 min", outcome: "You can compare the common ways to package API access and their cost to a developer." },
    { t: "h2", id: "models", text: "Five ways teams handle it" },
    {
      t: "p",
      text: "None of these is the right answer. Each one moves the cost to a different place.",
    },
    {
      t: "table",
      head: ["Model", "How it works", "Good for", "The cost"],
      rows: [
        ["Free reads, paid writes", "Anyone can read. Creating or changing data needs a paid plan.", "Reporting and sync tools that make your product more useful", "Developers who need to write hit a wall early"],
        ["API by plan", "The API is part of one or more plans.", "Products where integrations are a selling point", "Some customers upgrade only for the API and feel forced"],
        ["Priced service accounts", "A connected system takes a seat, usually a cheaper one.", "Seat based tools worried about leakage", "Friction, and a billing question for every integration"],
        ["Usage pricing", "You pay for what the API does.", "High volume products", "Hard for a customer to predict a bill"],
        ["A partner program", "Approved partners get access and support.", "A few important integrations", "Slower, and someone has to run it"],
      ],
    },
    { t: "h3", text: "What does the first call cost a developer?" },
    {
      t: "p",
      text: "A gate is any step between a developer and their first successful call. Each gate adds friction. Put a gate where the friction pays for itself, and nowhere else.",
    },
    {
      t: "path",
      caption: "Three ways in, from least to most friction",
      stops: [
        { name: "Self serve key", text: "The developer starts today. Good for reads and low risk endpoints." },
        { name: "Free trial", text: "Starts after sign up. Good when you want to know who is trying it." },
        { name: "Talk to sales", text: "Starts after a meeting. Good for endpoints that affect pricing or carry risk." },
      ],
    },

    { t: "level", n: 3, title: "The review", time: "4 min", outcome: "You can review each endpoint with three questions and write the answer down." },
    { t: "h2", id: "review", text: "Three questions per endpoint" },
    {
      t: "p",
      text: "Do this once for your endpoint list. Take an hour, sit with whoever owns pricing, and fill in one row per endpoint group.",
    },
    {
      t: "flow",
      caption: "Placing an endpoint on a plan",
      steps: [
        { q: "Who is it for?", no: "Nobody in particular. Question whether it should exist." },
        { q: "Does it replace the work of a seat?", no: "It adds value without taking a seat. Open it widely." },
        { q: "Does the first call cost more than the value it brings?", no: "Keep it easy. A self serve key is enough." },
      ],
      end: { title: "Gate it on purpose.", text: "A paid plan, a service account seat, or a conversation. Write down which one, and why." },
    },
    {
      t: "table",
      head: ["Endpoint group", "Who is it for", "Seat it replaces", "What the first call costs"],
      rows: [
        ["Read records", "Reporting tools, dashboards", "None", "A self serve key"],
        ["Create records", "Forms, automations", "Data entry seats", "A paid plan or a service account"],
        ["Bulk export", "Migration and backup", "None, but carries risk", "A conversation"],
        ["Admin actions", "Internal tooling", "Admin seats", "A conversation"],
      ],
    },
    {
      t: "p",
      text: "The table above is an example shape, not a recommendation. Fill in yours with your own endpoints and your own plan names.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "List your endpoint groups. Do not worry about the exact routes.",
        "For each one, write who it is for and which seat it replaces.",
        "Mark which ones are free today by accident, not by decision.",
        "Take the list to whoever owns pricing. Make the call together.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Should the API always cost something?", a: "No. An open API can be your best growth channel. The point is to choose, so a free endpoint is free on purpose." },
        { q: "Will gating the API push developers away?", a: "Some, yes. That is the friction trade. A gate that protects a revenue line or a risk is usually worth it. A gate that protects nothing is not." },
        { q: "Who should decide this in a team?", a: "The PM who owns the API and the PM who owns pricing, in the same room. If those are different people, this is the meeting that is missing." },
      ],
    },
  ],
};
