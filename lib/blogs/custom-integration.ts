import type { Blog } from "./types";

export const customIntegration: Blog = {
  slug: "answer-custom-integration-requests-with-a-path",
  number: "13",
  post: 13,
  title: "\"Can we build a custom integration?\" Answer with a path, not a maybe",
  summary:
    "Sales brings a deal that needs a tool you do not support. A maybe stalls the deal and buries the request. Five questions and three possible answers give sales something to say, and give you a signal.",
  date: "2027-02-09",
  readMinutes: 9,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["Integrations", "B2B SaaS", "Product management"],
  levels: [
    { n: 1, label: "The request", gain: "You can see what a maybe costs." },
    { n: 2, label: "Five questions", gain: "You can turn a vague request into a job." },
    { n: 3, label: "Three answers", gain: "You can answer with a path and log it so the pattern shows." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Every B2B PM gets this message from sales: the customer needs us to connect with a tool we do not support. A maybe slows the deal, and the request disappears into a backlog. Answer with one of three paths instead: yes, build it with us, or not now with a reason. Log every request in one place, and the pattern tells you what to build next.",
    },
    {
      t: "example",
      title: "Example: a deal waiting on a connector",
      note: "Made up to show the idea. Not a real deal.",
      paras: [
        "A sales rep writes in the team channel. A good prospect uses a niche project tool and wants their tasks to appear in your product. The PM replies that it might be possible and will look into it.",
        "Two weeks later the rep asks again. The PM has not looked yet. The prospect has picked another vendor. The request is in a thread nobody will search for, and the next rep with the same question will start from zero.",
      ],
    },

    { t: "level", n: 1, title: "The request", time: "3 min", outcome: "You can see what a maybe costs." },
    { t: "h2", id: "maybe", text: "A maybe stalls the deal" },
    {
      t: "table",
      head: ["What was said", "What it does to the deal", "What it does to the roadmap"],
      rows: [
        ["Sales request: needs a tool", "A real need is on the table", "A signal exists, if someone writes it down"],
        ["A maybe", "The prospect cannot plan", "No decision, so no signal"],
        ["The request is buried", "Next rep starts from zero", "The same ask is lost again"],
      ],
    },

    { t: "level", n: 2, title: "Five questions", time: "3 min", outcome: "You can turn a vague request into a job." },
    { t: "h2", id: "five-questions", text: "Start with the job" },
    {
      t: "path",
      caption: "Five questions, in order",
      stops: [
        { name: "Which tool?", text: "The exact product and plan, not a category." },
        { name: "What data?", text: "Which objects or fields need to move." },
        { name: "Which direction?", text: "Into your product, out of it, or both." },
        { name: "How often?", text: "Once, on a schedule, or as things happen." },
        { name: "Who uses it?", text: "A person or team, and what they do with the result." },
      ],
    },
    {
      t: "p",
      text: "These five turn 'we need an integration' into a job a developer can size. They also reveal when the request is smaller than it sounds. A one way, daily export is a very different thing from a two way, live sync.",
    },

    { t: "level", n: 3, title: "Three answers", time: "3 min", outcome: "You can answer with a path and log it so the pattern shows." },
    { t: "h2", id: "three-answers", text: "Give one of three answers" },
    {
      t: "compare",
      caption: "Three honest answers",
      cols: [
        { title: "Yes", points: ["It fits your default path", "Give a rough range, not a promise", "Name who owns it"] },
        { title: "Build it with us", points: ["The customer or a partner shares the work", "Agree who builds what", "Define what done looks like"] },
        { title: "Not now", points: ["Say why, in one line", "Offer the nearest alternative, such as the API", "Tell them what would change the answer"] },
      ],
    },
    {
      t: "flow",
      caption: "Choosing the answer",
      steps: [
        { q: "Does a native connector or the API already cover the job?", no: "Check the five answers. A new path is a bigger conversation." },
        { q: "Do we have capacity to build and keep it alive?", no: "Offer to build it with the customer, or say not now with a reason." },
      ],
      end: { title: "Yes, with a range.", text: "Log the request, name an owner and share what you will confirm next." },
    },
    {
      t: "code",
      text: "Request log (one row per request)\n\nDate:\nCustomer or prospect:\nTool and plan:\nData, direction, frequency:\nWho uses it:\nDeal at stake (yes or no):\nAnswer given: yes / build with us / not now\nReason:\nOwner:",
    },
    {
      t: "p",
      text: "Keep the log in one place, readable by sales and product. After a quarter, sort it by tool. The tools that appear again and again are your next connectors.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Collect the last few requests from sales and put them in one list.",
        "Run the five questions on the most recent one.",
        "Reply to that request with one of the three answers.",
        "Ask how your team answers these today, and what happens to the request after.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "What if I really do not know?", a: "Say what you will confirm and by when. A dated next step is a path, even if the final answer is not ready." },
        { q: "Is not now a bad answer?", a: "Not if it comes with a reason and an alternative. It is much better than a maybe that never resolves." },
        { q: "Who should own the log?", a: "Product, with edit access for sales. The aim is that nobody loses a request by forgetting to tell someone." },
      ],
    },
  ],
};
