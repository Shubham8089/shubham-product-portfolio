import type { Blog } from "./types";

export const webhooks: Blog = {
  slug: "webhooks-are-notifications-for-systems",
  number: "06",
  post: 6,
  title: "Webhooks are notifications for systems",
  summary:
    "PMs spend weeks on user notifications. Webhooks get none of that care, and a developer builds a whole workflow on them. Five product calls to design them well, in three levels.",
  date: "2027-01-14",
  readMinutes: 11,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Webhooks", "Developer experience", "APIs"],
  levels: [
    { n: 1, label: "The idea", gain: "You can see a webhook as a notification and ask the same questions of it." },
    { n: 2, label: "Five calls", gain: "You can name the five product decisions behind any webhook." },
    { n: 3, label: "Delivery", gain: "You can follow a delivery, a failure and a retry, and decide what to show a developer." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "A webhook is a notification for another system. A person reads a push notification and decides what to do. A system acts on a webhook without asking anyone. So the questions you ask about notifications apply with more force: what triggers it, what does it say, and what happens when it fails.",
    },
    {
      t: "example",
      title: "Example: an invoice event",
      note: "Made up to show the idea. Not a real product.",
      paras: [
        "A billing product sends an event when an invoice is paid. A customer's developer builds a flow on it: mark the order paid, send the receipt, release the goods.",
        "One day the event arrives twice because of a retry. The flow sends two receipts and releases the goods twice. The developer did nothing wrong. The product never said whether an event could repeat, or how to tell one from another.",
      ],
    },

    { t: "level", n: 1, title: "The idea", time: "3 min", outcome: "You can see a webhook as a notification and ask the same questions of it." },
    { t: "h2", id: "idea", text: "A notification for a system" },
    {
      t: "compare",
      caption: "Same questions, different reader",
      cols: [
        { title: "A notification", points: ["A person reads it", "Triggered by something that matters to them", "Missing one is annoying", "You can word it softly"] },
        { title: "A webhook", points: ["A system acts on it", "Triggered by an event the developer chose", "Missing one can break a workflow", "It has to be exact"] },
      ],
    },
    {
      t: "p",
      text: "You would never ship a push notification without deciding the copy, the trigger and what happens when it fails to send. A webhook needs the same decisions, written for a machine.",
    },

    { t: "level", n: 2, title: "Five calls", time: "4 min", outcome: "You can name the five product decisions behind any webhook." },
    { t: "h2", id: "five-calls", text: "Five product calls" },
    {
      t: "table",
      head: ["Call", "The decision", "A good default"],
      rows: [
        ["Events", "What events exist, and what they are called", "Named after what happened, like invoice.paid"],
        ["Payload", "How much data each event carries", "Full data, or an ID to fetch. Pick one on purpose"],
        ["Failure", "What happens when delivery fails", "Retries, a visible log and replay"],
        ["Trust", "How the receiver knows it came from you", "Signed, with an event ID and a time"],
        ["Change", "How events change over time", "Versioned and announced"],
      ],
    },
    { t: "h3", text: "Full data or an ID?" },
    {
      t: "p",
      text: "This is the one call with a real trade-off. Send the full payload and the developer saves a call, but you share more data. Send an ID and they fetch the rest, so you share less. If the event carries personal data, the second option is easier to defend.",
    },
    {
      t: "compare",
      caption: "The payload trade-off",
      cols: [
        { title: "Full data", points: ["One call for the developer", "More data leaves your product", "Harder to keep fields stable"] },
        { title: "An ID", points: ["An extra call to fetch the rest", "Less data shared", "The receiver always gets fresh data"] },
      ],
    },

    { t: "level", n: 3, title: "Delivery", time: "4 min", outcome: "You can follow a delivery, a failure and a retry, and decide what to show a developer." },
    { t: "h2", id: "delivery", text: "What happens when it goes wrong" },
    {
      t: "sequence",
      caption: "A delivery that fails once and is retried",
      lanes: [
        { label: "Your product", sub: "the sender" },
        { label: "Their server", sub: "the receiver" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Event invoice.paid, ID evt_1, signed" },
        { from: 1, to: 0, text: "2  Server error", dashed: true },
        { from: 0, to: 1, text: "3  Retry later with the same ID evt_1" },
        { from: 1, to: 0, text: "4  200 OK. Seen evt_1 once, so process it", dashed: true },
      ],
    },
    {
      t: "ul",
      items: [
        "**The same event can arrive twice.** Say so in your docs and put a stable event ID on every delivery, so the receiver can ignore repeats.",
        "**Show a delivery log.** The first thing a developer asks is whether you sent it. A log inside your product answers that without a support ticket.",
        "**Let them replay.** A failed event they can resend beats a data fix by hand.",
        "**Sign every event.** The receiver needs a way to know it really came from you, with a time so old copies cannot be replayed.",
        "**Version the payload.** A renamed field is a breaking change, even if nobody calls it an API.",
      ],
    },
    {
      t: "callout",
      title: "Check yours",
      text: "Pick one event from your product. Can a developer find, in under a minute, what it is called, what it carries, how it fails and how it will change? If not, that is your next sprint's product work.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "List your events and check each against the five calls.",
        "Decide full data or an ID, and write down why.",
        "Check that every event carries a stable ID and a signature.",
        "Ask which event a developer would subscribe to first.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Webhooks or polling?", a: "If the provider can push, webhooks are usually faster and cheaper for both sides. Polling is simpler to start with and easier to test. Recommend one and document the other." },
        { q: "How many retries are right?", a: "That is a product decision tied to your customers' tolerance. Pick a policy, publish it and show failures in a log." },
        { q: "Who owns webhooks in a team?", a: "Often nobody. Put the event list and the five calls on a roadmap, with a name next to them." },
      ],
    },
  ],
};
