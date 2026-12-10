import type { Blog } from "./types";

export const oauthApprovalGate: Blog = {
  slug: "oauth-approval-gate",
  number: "01",
  post: 1,
  title: "Know the OAuth approval gate before you commit the sprint",
  summary:
    "\"Connect Slack\" reads like one line in a spec. It can hide a new OAuth app, a consent screen and a review you do not control. Here is how to see the gate before you promise a date, in three levels of depth.",
  date: "2026-12-15",
  readMinutes: 12,
  author: "Shubham Bhosale",
  role: "Product Manager, Integrations & Developer Experience",
  tags: ["OAuth", "Integrations", "Developer experience"],
  levels: [
    {
      n: 1,
      label: "The gate",
      gain: "You can see whether a review is coming and give a date as a range, not a promise.",
    },
    {
      n: 2,
      label: "The flow",
      gain: "You can follow the sign in flow, and you know what the developer must set up first.",
    },
    {
      n: 3,
      label: "The build",
      gain: "You can write the gate line into a spec and defend every permission you ask for.",
    },
  ],
  blocks: [
    { t: "h2", id: "short-answer", text: "Short answer" },
    {
      t: "p",
      text: "\"Connect Slack\" is one line in a spec and usually the start of a three part job. The developer registers an app with the provider. Then they build the sign in flow. Then the provider decides whether other companies' users are allowed to use it. The first two parts you can plan. The third is a queue you do not control.",
    },
    {
      t: "p",
      text: "So ask which review applies before you give a date, and add its wait to the estimate.",
    },
    {
      t: "p",
      text: "This post has three levels. Read as far as you need and stop. Each level stands on its own.",
    },

    {
      t: "example",
      title: "Example: a PM at a small SaaS team",
      note: "Made up to show the idea. Not a real team.",
      paras: [
        "Mira writes one line in a spec: connect the product to a chat tool, so account managers see deal alerts in their channels. Engineering says one sprint.",
        "On day two the developer opens a ticket of his own. He needs an app registered in the provider's developer console, a redirect address for each environment, and a list of permissions the app will ask for. On day four he learns that until the provider reviews the app, only a short list of test accounts can connect.",
        "The sprint ends with a demo on the team's own workspace. Customers were the whole point of the feature, and nobody can say when the first one can connect. The review has its own queue, and it has not started, because nobody filled in the form.",
      ],
    },

    {
      t: "level",
      n: 1,
      title: "The gate",
      time: "3 min",
      outcome:
        "You can tell whether a review is coming, and you can give a date as a range instead of a promise.",
    },
    { t: "h2", id: "what-gate", text: "What the gate is" },
    {
      t: "p",
      text: "A provider will not let any random app read its users' data. Before your integration can ask a customer to connect, the provider wants to know your app, what it will ask for, and who is behind it.",
    },
    {
      t: "p",
      text: "Registration is a form you fill in once. Review is a person or a team at the provider reading your answers. That review is the gate. It can pass, it can come back with questions, or it can be rejected. Each outcome costs time, and none of that time sits in your sprint plan.",
    },
    { t: "h3", text: "Does your spec hit a gate?" },
    {
      t: "p",
      text: "Run the line in your spec through these four questions. Most integrations stop at the first or second.",
    },
    {
      t: "flow",
      caption: "Does your spec hit a gate? Read top to bottom.",
      steps: [
        { q: "Does the feature act on a customer's account in another app?", no: "No OAuth. An API key or a file import will do. No gate." },
        { q: "Will customers outside your own team connect it?", no: "Internal app. Usually no public review. An admin may still approve the install." },
        { q: "Does it ask for permissions on private data, like mail, files, contacts or messages?", no: "A lighter check. Often a listing form and a privacy policy." },
      ],
      end: { title: "Full review.", text: "Plan for questions, a demo video and possible rework. Your date is the build, plus the provider's wait, plus a buffer." },
    },
    { t: "h3", text: "Three ways it goes wrong" },
    {
      t: "ul",
      items: [
        "**Wait.** The review sits in a queue. You cannot speed it up, and the provider rarely gives a date you can plan around.",
        "**Rework.** The reviewer asks you to ask for less, or to show each permission in use in a demo video. Your developer is back in the code after the sprint has closed.",
        "**Rejection.** Usually a vague reason for a permission, a missing privacy policy, or a consent screen that does not match your website.",
      ],
    },
    { t: "h3", text: "What to do about it as the PM" },
    {
      t: "ol",
      items: [
        "Ask the gate question in refinement, before the estimate. \"Which review applies, and who runs it?\"",
        "Start the registration in week one, in parallel with the build. The form takes an afternoon. Waiting for it takes weeks.",
        "Put the app under a company account, not a developer's personal login.",
        "Ask for the narrowest permission that does the job. It is the one lever that changes the review you face.",
      ],
    },
    {
      t: "callout",
      title: "The date, written honestly",
      text: "First customer date = build time + the provider's review wait + one round of rework. Give the first as a number you checked. Give the second as a range and say it belongs to the provider. Keep the third as a buffer.",
    },

    {
      t: "level",
      n: 2,
      title: "The flow",
      time: "5 min",
      outcome:
        "You can follow the sign in flow, and you know what your developer has to set up before it works.",
    },
    { t: "h2", id: "how-flow", text: "How the connection actually happens" },
    {
      t: "p",
      text: "You do not need to write this. You need to follow it when a developer says \"the redirect is failing\" and know whether that is a ten minute fix or a day lost. Here is the standard flow, called the authorization code flow, step by step.",
    },
    {
      t: "sequence",
      caption: "The authorization code flow. Review happens around steps 2 and 3.",
      lanes: [
        { label: "Browser", sub: "the user" },
        { label: "Your server", sub: "your app" },
        { label: "Provider", sub: "sign in and API" },
      ],
      band: [1, 2],
      msgs: [
        { from: 0, to: 1, text: "1  Click Connect" },
        { from: 0, to: 2, text: "2  Sent to sign in: client ID, scopes, state" },
        { from: 2, to: 0, text: "3  Sign in and approve the consent screen" },
        { from: 2, to: 1, text: "4  Back to your redirect URI with a code" },
        { from: 1, to: 2, text: "5  Code + client secret, asking for tokens" },
        { from: 2, to: 1, text: "6  Access token + refresh token", dashed: true },
        { from: 1, to: 2, text: "7  API call with the access token" },
        { from: 1, to: 2, text: "8  Token expired: refresh token asks for a new one" },
      ],
    },
    {
      t: "p",
      text: "Two things to notice. The user never gives your app their password. They sign in at the provider and approve a list of permissions, and your app gets a token that can do only that. And the client secret in step 5 never leaves your server. If it leaks, you rotate it, and every connection that depends on it is at risk.",
    },
    {
      t: "p",
      text: "The review happens around steps 2 and 3. Until your app is approved, the provider may show a warning screen on the consent step, or refuse anyone who is not on a short list of test users. That is why the demo on your own workspace works and the first customer does not.",
    },
    { t: "h3", text: "What has to exist before step 2" },
    {
      t: "table",
      head: ["Item", "What it is", "Who decides", "Where it bites"],
      rows: [
        [
          "Client ID and secret",
          "Your app's identity at the provider",
          "Provider issues, your team stores",
          "A leaked secret means rotating it everywhere",
        ],
        [
          "Redirect URI",
          "The exact address the provider may send users back to",
          "Developer",
          "One per environment. A single wrong character fails the whole flow",
        ],
        [
          "Scopes",
          "The permissions your app asks for",
          "PM with the developer",
          "They decide which review you face",
        ],
        [
          "Consent screen",
          "App name, logo, privacy policy link, support email",
          "PM and design",
          "Reviewers often check it against your public website",
        ],
        [
          "Test or published",
          "Who is allowed to connect today",
          "Provider rules",
          "Moving from test to published is what triggers review",
        ],
        [
          "App owner account",
          "The account the app is registered under",
          "PM and ops",
          "A personal account leaves the company with the person",
        ],
      ],
    },
    { t: "h3", text: "Five questions to ask for every app" },
    {
      t: "ol",
      items: [
        "Who reviews it, and what do they ask for?",
        "How long does it usually take, and where is that written down?",
        "What blocks an approval most often?",
        "Is there a faster path: an internal install, a narrower scope, a partner program?",
        "Who on our side owns the app account and gets the provider's emails?",
      ],
    },

    {
      t: "level",
      n: 3,
      title: "The build",
      time: "6 min",
      outcome:
        "You can write the gate line into a spec and defend every permission you ask for.",
    },
    { t: "h2", id: "scopes", text: "Scopes decide the review" },
    {
      t: "p",
      text: "Providers group permissions into tiers, and the tier decides how hard the review is. The names differ, but the shape is the same everywhere: the more private data a permission can reach, the heavier the check. Google makes the clearest example.",
    },
    {
      t: "tiers",
      caption: "Scope tiers. The more private data a permission reaches, the heavier the review.",
      rows: ["Reaches", "Review"],
      items: [
        { name: "Basic", a: "Who the user is. Sign in, name, email.", b: "Light. Usually a consent screen and a privacy policy." },
        { name: "Sensitive", a: "Reads or writes private user data, like mail, calendar or files the app did not create.", b: "App verification. A reason per scope and a demo." },
        { name: "Restricted", a: "Broad access, like every file in a user's drive.", b: "Verification plus a yearly security assessment (CASA, on Google)." },
      ],
    },
    {
      t: "p",
      text: "On Google, sensitive scopes need app verification. Restricted scopes need verification and a yearly security assessment called CASA. Google Drive shows how much a scope choice matters. A file level scope that touches only files your app creates or the user opens avoids the assessment that full Drive access brings. Same feature, a much lighter review.",
    },
    {
      t: "p",
      text: "Provider policies change, so check the current policy page before you plan. Treat the tiers above as the shape of the problem and the provider's page as the source.",
    },
    { t: "h3", text: "The review package" },
    {
      t: "p",
      text: "Reviewers tend to ask for the same four things. Have them ready before you submit and you remove a round of back and forth.",
    },
    {
      t: "ul",
      items: [
        "A one line reason for every scope, written as what the user gets, not what your code does.",
        "A short demo video that shows each scope in use.",
        "A privacy policy and a consent screen that match your public website.",
        "Proof that you own the domain you redirect to.",
      ],
    },
    { t: "h3", text: "What breaks after launch" },
    {
      t: "p",
      text: "Approval is not the end. Tokens expire, people leave, and a new feature can ask for a new scope. Keep this table next to the launch checklist.",
    },
    {
      t: "table",
      head: ["Symptom", "Likely cause", "Who fixes it"],
      rows: [
        [
          "Sync stops for one customer",
          "Their refresh token was revoked by the user or an admin",
          "The customer reconnects. Your app should show a clear reconnect prompt",
        ],
        [
          "Sync stops for every customer",
          "The client secret was rotated, or the provider suspended the app",
          "You",
        ],
        [
          "\"Redirect URI mismatch\" at sign in",
          "The registered address differs from the one your app sends",
          "Developer",
        ],
        [
          "Users see an \"unverified app\" warning",
          "The app has not finished review",
          "You, by finishing the review",
        ],
        [
          "A new feature returns 403",
          "It needs a scope that is not on the approved list. Adding one can send you back to review",
          "PM and developer, together",
        ],
      ],
    },
    { t: "h3", text: "Two choices to make early" },
    {
      t: "ul",
      items: [
        "**Test or published.** Know today who can connect and how many. A demo that works only for test users is a demo, not a launch.",
        "**Webhooks or polling.** If the provider can push events to you, you need a public address it can reach, and some providers review that too. If you poll, you pay in rate limits instead.",
      ],
    },
    { t: "h3", text: "The line that goes in your spec" },
    {
      t: "p",
      text: "Use this template in every integration spec. It is short on purpose. The point is that every blank has a name next to it.",
    },
    {
      t: "code",
      text: "Integration: Connect {App}\nAuth: OAuth\nScopes: {list}  |  Tier: {basic / sensitive / restricted}\nReview: {who runs it, what they ask for}\nApp owner: {company account, two admins}\nToday: {test mode or published, who can connect}\nFirst customer date: build + review wait + one rework round",
    },

    { t: "h2", id: "this-week", text: "What to do this week" },
    {
      t: "ol",
      items: [
        "Pick one integration on your roadmap and fill in the line above.",
        "Ask the developer for the list of scopes and which tier each one sits in.",
        "Find out who owns the app account today.",
        "Rewrite the date as build, plus review, plus rework. Say out loud which part is not yours.",
      ],
    },

    { t: "h2", id: "quick-questions", text: "Quick questions" },
    {
      t: "qa",
      items: [
        {
          q: "Can I skip the review?",
          a: "Sometimes, by staying inside what the provider allows without one: an internal app, test mode for a handful of accounts, or a narrower scope. If customers outside your team need it, plan on a review.",
        },
        {
          q: "Who should own the app?",
          a: "A company account with at least two admins, not a developer's personal login. The provider's emails about review and policy changes land there, and you want more than one person to see them.",
        },
        {
          q: "Does an API key avoid all of this?",
          a: "For some providers, yes. When the feature acts on a customer's own account, OAuth is usually the way in, and that is where the gate sits.",
        },
      ],
    },

    { t: "h2", id: "authguide", text: "If you do not want to do this by hand" },
    {
      t: "p",
      text: "Doing this by hand for every app is slow, which is why I built [AuthGuide](https://authguide.vercel.app/). Pick an app and it gives you one guide: the steps, who does what, wait times, blockers and faster alternatives.",
    },
    {
      t: "p",
      text: "Every claim in a guide has a source and a trust rating: High, Medium, Low or Unknown. The rating is scored by code, not by the model, and when nothing is found the answer is Unknown. It drafts the scope justification and the demo script. You submit. Nothing goes to the provider without you.",
    },
    {
      t: "p",
      text: "Open any app at [authguide.vercel.app](https://authguide.vercel.app/).",
    },
    {
      t: "callout",
      title: "Note",
      text: "General information from my own work on integrations. Provider rules change, so check the provider's current documentation before you plan a date.",
    },
  ],
};
