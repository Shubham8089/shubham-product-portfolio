import type { Blog } from "./types";

export const nativeApiZapier: Blog = {
  slug: "native-connector-public-api-or-zapier",
  number: "07",
  post: 7,
  title: "Native connector, public API or Zapier: choose before sales chooses for you",
  summary:
    "Every sales call asks whether you integrate with the tool they already use. There are three ways to say yes, and each moves the work to a different owner. Choose on purpose, in three levels.",
  date: "2027-01-19",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Integrations", "B2B SaaS", "Product strategy"],
  levels: [
    { n: 1, label: "The question", gain: "You can name the three paths and who owns each." },
    { n: 2, label: "The choice", gain: "You can place an integration request on the right path." },
    { n: 3, label: "The cost", gain: "You know what each path costs after launch, not only to build." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Every B2B sales call ends with the same question: do you integrate with the tool we already use? You can say yes with a native connector, with a public API, or through an automation tool such as Zapier or n8n. Each one moves the work to a different owner, so the choice belongs in product strategy, not in whoever shouted loudest this quarter.",
    },
    {
      t: "example",
      title: "Example: three customers, one question",
      note: "Made up to show the idea. Not real customers.",
      paras: [
        "Three prospects ask for the same integration with an accounting tool. The first is a large customer who wants it deep and reliable. The second has developers on staff and wants an API to build their own. The third uses a mix of tools and just wants things to move between them.",
        "A native connector helps the first. A public API helps the second. An automation tool helps the third. A team without a default will build all three in a hurry, then maintain all three.",
      ],
    },

    { t: "level", n: 1, title: "The question", time: "3 min", outcome: "You can name the three paths and who owns each." },
    { t: "h2", id: "three-paths", text: "Three paths, three owners" },
    {
      t: "compare",
      caption: "Who does the work on each path",
      cols: [
        { title: "Native connector", points: ["Many customers on a core workflow", "Your team builds and maintains it", "Deep and reliable, but slow to add"] },
        { title: "Public API", points: ["Varied needs, customers with developers", "The customer builds it", "Flexible, but someone has to code it"] },
        { title: "Automation tools", points: ["The long tail of tools", "Runs on a platform you do not control", "Fast to offer, but you depend on someone else"] },
      ],
    },

    { t: "level", n: 2, title: "The choice", time: "4 min", outcome: "You can place an integration request on the right path." },
    { t: "h2", id: "choice", text: "Place the request" },
    {
      t: "flow",
      caption: "Which path for this request?",
      steps: [
        { q: "Do many customers use this tool for a core workflow of yours?", no: "Skip native for now. A public API or an automation tool will serve a smaller group." },
        { q: "Is the workflow stable enough that your team can maintain it?", no: "Wait. A connector on a moving target becomes a full time job." },
        { q: "Can your team support the connector after launch, not only build it?", no: "Offer an API and an automation tool. Revisit native when the capacity exists." },
      ],
      end: { title: "Build a native connector.", text: "It is a product, with an owner, a roadmap and support. Treat it like one." },
    },
    {
      t: "p",
      text: "Most requests do not clear all three questions. That is fine. It tells you the answer is an API or an automation tool, and you can say so on the call with confidence.",
    },

    { t: "level", n: 3, title: "The cost", time: "4 min", outcome: "You know what each path costs after launch, not only to build." },
    { t: "h2", id: "cost", text: "Ask three things before you commit" },
    {
      t: "table",
      head: ["Question", "Why it matters", "Where it hurts"],
      rows: [
        ["Who maintains it?", "Providers change their APIs and policies", "A connector nobody owns breaks quietly"],
        ["Who owns the auth?", "Someone holds the app registration and the review", "A review with no owner stalls for weeks"],
        ["How deep does the sync go?", "One way, two way, fields, deletions", "A shallow sync that customers expect to be deep"],
      ],
    },
    {
      t: "sequence",
      caption: "Where the work lands on each path",
      lanes: [
        { label: "Customer", sub: "needs the data to move" },
        { label: "Your team", sub: "the product" },
        { label: "A platform", sub: "the other tool" },
      ],
      msgs: [
        { from: 0, to: 1, text: "Native: you build and run the connector" },
        { from: 0, to: 1, text: "API: they build, you document and support" },
        { from: 0, to: 2, text: "Automation: they use a platform you do not run" },
      ],
    },
    {
      t: "callout",
      title: "A default",
      text: "Choose a default path for your product, and write it down. A default does not forbid the other two. It stops every request from becoming a debate.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "List your last five integration requests and place each on a path.",
        "Write your default path on one line.",
        "Ask who owns each existing connector today, by name.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is native always better?", a: "No. It is deeper and costs more to keep alive. For a long tail of tools, an automation platform may serve customers faster." },
        { q: "Can a public API replace connectors?", a: "For customers with developers, yes. For customers without them, it hands the work back to the customer." },
        { q: "How do I answer on a sales call?", a: "Say which path fits their case and what it takes. A clear path beats a vague yes every time." },
      ],
    },
  ],
};
