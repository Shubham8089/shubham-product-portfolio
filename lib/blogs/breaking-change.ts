import type { Blog } from "./types";

export const breakingChange: Blog = {
  slug: "a-breaking-change-is-a-broken-promise",
  number: "10",
  post: 10,
  title: "A breaking change is a broken promise",
  summary:
    "A renamed field is a cleanup for you and an outage for the developer who built on it. How versions work, how much notice developers get and where changes are announced are product decisions.",
  date: "2027-01-28",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["APIs", "Versioning", "Developer experience"],
  levels: [
    { n: 1, label: "The gap", gain: "You can see a change from the developer's side." },
    { n: 2, label: "What breaks", gain: "You can tell a breaking change from a safe one." },
    { n: 3, label: "Change policy", gain: "You can write a policy that reaches developers before production does." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "A developer built their product on your API. Then you renamed a field. For you it was a cleanup. For them it was an outage they found in production. A breaking change without a plan breaks a promise to the people who build on you, so treat every API change as a promise you are about to break, and decide how developers will hear about it first.",
    },
    {
      t: "example",
      title: "Example: one field, two views",
      note: "Made up to show the idea. Not a real product.",
      paras: [
        "A team renames a field from 'phone' to 'mobile' because the new name matches the interface. The change ships on a Tuesday. The pull request is small and the review is quick.",
        "On Wednesday a customer's integration starts sending records with an empty phone number. Their sync does not fail loudly. It just stops filling in a field their sales team depends on. They find out from a rep, two weeks later.",
      ],
    },

    { t: "level", n: 1, title: "The gap", time: "3 min", outcome: "You can see a change from the developer's side." },
    { t: "h2", id: "gap", text: "A cleanup for you, an outage for them" },
    {
      t: "compare",
      caption: "The same change, two views",
      cols: [
        { title: "You rename a field", points: ["A tidy up", "One pull request", "The interface now matches"] },
        { title: "Their integration", points: ["An outage", "No error at the time of change", "Found later, by someone else"] },
      ],
    },
    {
      t: "p",
      text: "The developer cannot see your roadmap. All they have is the contract you published. If the contract changes without notice, you have taught them not to trust it.",
    },

    { t: "level", n: 2, title: "What breaks", time: "3 min", outcome: "You can tell a breaking change from a safe one." },
    { t: "h2", id: "what-breaks", text: "What breaks integrations" },
    {
      t: "compare",
      caption: "Breaks, and rarely breaks",
      cols: [
        { title: "Breaks", points: ["Renamed or removed fields", "New required parameters", "Changed payloads or types", "Narrower scopes"] },
        { title: "Rarely breaks", points: ["New optional fields", "New endpoints", "New optional parameters"] },
      ],
    },
    {
      t: "flow",
      caption: "Is this change breaking?",
      steps: [
        { q: "Does an existing developer have to change their code for it to keep working?", no: "Likely safe. Announce it in the changelog anyway." },
        { q: "Could a field disappear, rename or change type for any existing call?", no: "Check optional parameters. Adding is usually safe." },
      ],
      end: { title: "Treat it as breaking.", text: "Version it, announce it, set a date and publish a migration guide." },
    },

    { t: "level", n: 3, title: "Change policy", time: "4 min", outcome: "You can write a policy that reaches developers before production does." },
    { t: "h2", id: "policy", text: "The PM decides these five things" },
    {
      t: "table",
      head: ["Decision", "What to write down", "A good default"],
      rows: [
        ["Versioning", "How versions are named and how many are live", "Old versions keep working while a new one runs beside them"],
        ["Notice", "How long before a change takes effect", "A fixed period, stated in the docs"],
        ["Deprecation marks", "How a feature is flagged before it goes", "A marker in the docs and in the response"],
        ["The changelog", "Where every change is recorded", "One page, newest first, with dates"],
        ["The migration guide", "How to move from old to new", "Before and after for each change"],
      ],
    },
    {
      t: "path",
      caption: "The life of a deprecation",
      stops: [
        { name: "Announce", text: "Changelog entry, email to registered developers, a marker in the docs." },
        { name: "Mark", text: "The old field or version is flagged in responses and in the reference." },
        { name: "Support both", text: "Old and new work side by side for the notice period." },
        { name: "Remind", text: "A second notice before the date, to anyone still calling the old one." },
        { name: "Retire", text: "The old version is removed on the date promised." },
      ],
    },
    {
      t: "callout",
      title: "Reach them before production does",
      text: "How do your developers hear about changes today? If the answer is that they find out when something breaks, the policy above is the work.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Find the last change that was breaking and ask how developers heard about it.",
        "Write your notice period and put it in the docs.",
        "Start a changelog page if you do not have one.",
        "Add 'breaking?' as a question on your pull request template.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is adding a field safe?", a: "Usually, because well built clients ignore fields they do not know. Say so in your docs so developers build that way." },
        { q: "How long should the notice period be?", a: "It depends on your customers and how often they release. Pick a period, publish it and keep to it." },
        { q: "What if we must break something fast, for security?", a: "Do it, and say so plainly and quickly. A security fix with an honest note is not the same as a cleanup with none." },
      ],
    },
  ],
};
