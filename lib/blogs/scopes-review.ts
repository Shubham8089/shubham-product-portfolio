import type { Blog } from "./types";

export const scopesReview: Blog = {
  slug: "scopes-decide-the-review-you-face",
  number: "11",
  post: 11,
  title: "The scopes you ask for decide the review you face",
  summary:
    "The scope list for an OAuth app is usually written near the end of the build, and by then it has already set your launch date. Decide scopes in the spec, with a reason for each.",
  date: "2027-02-02",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["OAuth", "Security", "Developer experience"],
  levels: [
    { n: 1, label: "The late list", gain: "You can see why the scope list belongs in the spec, not at the end of the build." },
    { n: 2, label: "Narrower is lighter", gain: "You can trade a broad scope for a narrower one and see the effect on review." },
    { n: 3, label: "The scope table", gain: "You can write a reason and an alternative for every scope you ask for." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "A scope is a permission your app asks for. The list is usually written by a developer near the end of the build, and by then it has already decided your launch date. On Google, sensitive scopes need app verification, and restricted scopes also need a yearly security assessment called CASA. A narrower scope can mean a lighter review. That trade-off is a product decision, so it belongs in the spec before the build starts.",
    },
    {
      t: "callout",
      title: "Check the source",
      text: "Provider policies change. The Google details here come from my notes and should be checked against Google's current OAuth verification and restricted scope pages before you plan around them.",
    },
    {
      t: "example",
      title: "Example: a file picker",
      note: "Made up to show the idea. Not a real product.",
      paras: [
        "A product lets users attach files from their cloud drive. The developer picks the permission that reads everything, because it is the one in the first tutorial and it works on the first try.",
        "Weeks later, the review comes back asking why the app needs every file. The PM has no good answer, because the feature only ever opens one file the user picks. A narrower scope would have done the job, and avoided the assessment that broad access brings.",
      ],
    },

    { t: "level", n: 1, title: "The late list", time: "3 min", outcome: "You can see why the scope list belongs in the spec, not at the end of the build." },
    { t: "h2", id: "late-list", text: "Scopes set the date" },
    {
      t: "p",
      text: "A scope is cheap to add and expensive to defend. Every permission you ask for will be read by a reviewer who has to be convinced the app needs it. The wider the permission, the harder the conversation.",
    },
    {
      t: "tiers",
      caption: "How scope tiers usually map to review on Google",
      rows: ["Reaches", "Review"],
      items: [
        { name: "Basic", a: "Sign in and basic profile.", b: "A consent screen and a privacy policy." },
        { name: "Sensitive", a: "Private user data, like mail, calendar and some files.", b: "App verification." },
        { name: "Restricted", a: "Broad access, like every file in a drive.", b: "Verification and a yearly security assessment (CASA)." },
      ],
    },

    { t: "level", n: 2, title: "Narrower is lighter", time: "3 min", outcome: "You can trade a broad scope for a narrower one and see the effect on review." },
    { t: "h2", id: "narrower", text: "A narrower scope, a lighter review" },
    {
      t: "p",
      text: "Cloud drives show the idea clearly. A file level scope reaches only files the app creates or the user opens through it. It avoids the assessment that full drive access brings. The feature is the same. The review is lighter.",
    },
    {
      t: "compare",
      caption: "The same feature, two scopes",
      cols: [
        { title: "Full drive access", points: ["Reads every file", "Brings the heavier assessment", "Hard to justify for a file picker"] },
        { title: "File level scope", points: ["Only files the user hands to the app", "Avoids the assessment", "Matches what the feature actually does"] },
      ],
    },
    {
      t: "flow",
      caption: "Do you need this scope?",
      steps: [
        { q: "Is there a feature in the spec that cannot work without it?", no: "Cut it. A scope with no feature is a review question you do not need." },
        { q: "Is there a narrower scope that does the same job?", no: "Keep it, and write down why the narrower one does not work." },
      ],
      end: { title: "Ask for the narrower one.", text: "You get a lighter review and a simpler story for the user's consent screen." },
    },

    { t: "level", n: 3, title: "The scope table", time: "4 min", outcome: "You can write a reason and an alternative for every scope you ask for." },
    { t: "h2", id: "scope-table", text: "Each scope needs a reason" },
    {
      t: "p",
      text: "Put this table in the spec, next to the feature it serves. It is the first thing a reviewer will ask for, and the first place you will spot a scope that does not belong.",
    },
    {
      t: "table",
      head: ["The scope", "The reason, in one line", "A narrower option"],
      rows: [
        ["Read files the user opens", "To show the file the user picked", "Already the narrowest option"],
        ["Read all files", "Listed as needed for search", "Search only the files the user opened"],
        ["Read mail", "Wanted for a future feature", "Cut it until the feature exists"],
        ["Basic profile", "To show who is signed in", "Already the narrowest option"],
      ],
    },
    {
      t: "ul",
      items: [
        "**Write the reason as what the user gets,** not what your code does.",
        "**Keep the narrower option column honest.** If it is empty, say why.",
        "**Review it again before every release.** A new feature that asks for a new scope can send you back to review.",
      ],
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "List every scope in your spec, with one line on why.",
        "Mark which tier each one sits in, using the provider's own page.",
        "Ask which one you would cut if a reviewer asked you to defend it.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Can I add a scope later?", a: "Often, yes. It can also send you back to review, so treat a new scope as a small launch of its own." },
        { q: "Who writes the reasons?", a: "The PM drafts them, because they describe user value. The developer checks them against the code." },
        { q: "Is this only about Google?", a: "No. Other providers group permissions too. The names differ, but the idea holds: broader means heavier." },
      ],
    },
  ],
};
