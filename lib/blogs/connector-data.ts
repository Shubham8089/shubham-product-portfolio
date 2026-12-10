import type { Blog } from "./types";

export const connectorData: Blog = {
  slug: "know-what-personal-data-your-connectors-send",
  number: "15",
  post: 15,
  title: "Know what personal data each of your connectors sends out",
  summary:
    "Connectors often send every field by default, because that was the easiest thing to build. DPDP expects personal data limited to what the purpose needs. A field review for integration PMs, in three levels.",
  date: "2027-02-16",
  readMinutes: 10,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["DPDP", "Integrations", "Data privacy"],
  levels: [
    { n: 1, label: "The default", gain: "You can see why a sync sends more than the workflow needs." },
    { n: 2, label: "The field list", gain: "You can write the field list that every connector spec should carry." },
    { n: 3, label: "Mark what is not needed", gain: "You can review one connector and cut what the workflow does not use." },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "Most integration specs describe what the sync does. Very few list which personal data leaves the product. A connector that sends every field was easy to build and is hard to defend. DPDP expects personal data to be limited to what the purpose needs, so for an integration PM the work starts with the field list.",
    },
    {
      t: "callout",
      title: "A note on scope",
      text: "This is general information from a product point of view, not legal advice. Who decides the purpose, and what the Act requires of each party, are questions for counsel.",
    },
    {
      t: "example",
      title: "Example: a sync to an email tool",
      note: "Made up to show the idea. Not a real connector.",
      paras: [
        "A product syncs new contacts to an email tool so the marketing team can send a welcome series. The developer maps every contact field, because the mapping screen listed them all and it was quicker to tick them all.",
        "The workflow needs an email address and a first name. The sync also sends a phone number, a home address and notes a sales rep typed in. Nobody decided that. It was the default.",
      ],
    },

    { t: "level", n: 1, title: "The default", time: "3 min", outcome: "You can see why a sync sends more than the workflow needs." },
    { t: "h2", id: "default", text: "Connectors send every field by default" },
    {
      t: "table",
      head: ["Field", "Sent by default", "Needed by the welcome series"],
      rows: [
        ["Name", "Sent", "First name only"],
        ["Email", "Sent", "Needed"],
        ["Phone", "Sent", "Not needed"],
        ["Address", "Sent", "Not needed"],
      ],
    },
    {
      t: "p",
      text: "Illustrative. The point is the right hand column. Nobody wrote it down, so the default decided.",
    },

    { t: "level", n: 2, title: "The field list", time: "3 min", outcome: "You can write the field list that every connector spec should carry." },
    { t: "h2", id: "field-list", text: "Decide these before it ships" },
    {
      t: "ol",
      items: [
        "Which fields leave your product.",
        "Why each one leaves.",
        "How a deletion reaches the other tool.",
        "Where syncs are logged.",
      ],
    },
    {
      t: "sequence",
      caption: "What a connector review looks at",
      lanes: [
        { label: "Your product", sub: "the source" },
        { label: "Connector", sub: "the mapping" },
        { label: "Other tool", sub: "the destination" },
      ],
      msgs: [
        { from: 0, to: 1, text: "1  Contact created, fields mapped" },
        { from: 1, to: 2, text: "2  Only the listed fields leave" },
        { from: 0, to: 1, text: "3  Deletion or withdrawal" },
        { from: 1, to: 2, text: "4  Deletion reaches the other tool" },
        { from: 1, to: 1, text: "Each step is written to a sync log", dashed: true },
      ],
    },
    {
      t: "p",
      text: "The second and fourth steps are the ones teams skip. Sending fewer fields is a mapping change. Carrying a deletion across is a design decision, and it should be in the spec.",
    },

    { t: "level", n: 3, title: "Mark what is not needed", time: "4 min", outcome: "You can review one connector and cut what the workflow does not use." },
    { t: "h2", id: "mark", text: "Mark what the workflow does not need" },
    {
      t: "flow",
      caption: "Should this field leave?",
      steps: [
        { q: "Does the workflow use this field to do its job?", no: "Do not send it. Remove it from the mapping." },
        { q: "Is the purpose for this field stated, and does it match what the person agreed to?", no: "Pause. Decide the purpose before the field goes anywhere." },
      ],
      end: { title: "Send it.", text: "Record why it leaves, so the answer is on file and not in someone's head." },
    },
    {
      t: "table",
      head: ["Field", "Needed by this workflow", "Decision"],
      rows: [
        ["Email", "Needed", "Send"],
        ["Phone", "Not needed", "Do not send"],
        ["Address", "Not needed", "Do not send"],
      ],
    },
    {
      t: "ul",
      items: [
        "**Mark the fields on the mapping screen itself.** A review that lives in a document does not survive the next change.",
        "**Treat a new field as a change request,** not a convenience. It needs a reason like any other.",
        "**Check the destination too.** The other tool may keep the data longer than you do.",
      ],
    },
    {
      t: "callout",
      title: "Who decides the purpose",
      text: "For many connectors, the customer decides why the data is used and you process it for them. That changes who needs to approve a field. Confirm the split with counsel for your setup.",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "List every personal field one connector sends.",
        "Mark what the workflow does not need.",
        "Check how a deletion reaches the other tool.",
        "Ask whether you know all the fields today.",
      ],
    },
    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        { q: "Is sending fewer fields always possible?", a: "Often. Where it is not, write down why the field is needed. That written reason is the useful part." },
        { q: "Does this apply to webhooks?", a: "Yes. A full payload shares more than an ID. See the post on webhooks for that trade-off." },
        { q: "Where do I start?", a: "With the connector that sends data to the most people, and the one field you cannot explain." },
      ],
    },
  ],
};
