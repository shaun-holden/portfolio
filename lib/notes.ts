// ─── Notes ────────────────────────────────────────────────────────────────────
// Short posts about running a team of AI coding agents. They go up on
// LinkedIn each Tuesday; each one shows here once its publishAt time passes.
// To add a note: copy an entry, give it a new slug and date, and paste the text
// as paragraphs. Lines starting with "→ " show as a list.

export type Note = {
  slug: string;
  title: string;
  publishAt: string; // ISO time with offset, e.g. "2026-12-29T10:00:00-05:00"
  summary: string;
  body: string[];
  linkedinUrl?: string; // optional link to the LinkedIn post for comments
};

export const LINKEDIN_PROFILE = "https://linkedin.com/in/deshaun-holden-17791011";

export const notes: Note[] = [
  {
    slug: "the-backup-nobody-looked-at",
    title: "My AI researcher found a problem I didn't know I had",
    publishAt: "2026-12-08T10:00:00-05:00",
    linkedinUrl: "https://lnkd.in/p/eqz7fB9t",
    summary: "\"Nothing has gone wrong yet\" isn't a security plan. The riskiest parts of a system are often the ones that quietly work.",
    body: [
      "One of the agents on my AI coding team can't change a single line of code. It only reads. Before we built a new weekly backup, I asked it to check what already existed.",
      "It found a daily backup I'd forgotten about. It worked. It was also unencrypted, and the login it used could change anything in the database.",
      "Nothing had gone wrong. But \"nothing has gone wrong yet\" isn't a security plan.",
      "What we changed:",
      "→ Backups are encrypted, and only I hold the key.",
      "→ The backup uses a login that can only read.",
      "→ We proved an encrypted copy restores before deleting the old ones.",
      "→ The old password was replaced.",
      "The lesson: the riskiest parts of a system are often the ones that quietly work, because nobody looks at them.",
      "What's something in your setup that works, but nobody has looked at in a while?",
    ],
  },
  {
    slug: "the-agent-that-cant-touch-anything",
    title: "The agent that can't touch anything",
    publishAt: "2026-12-01T10:00:00-05:00",
    linkedinUrl: "https://lnkd.in/p/ei2NyVcX",
    summary: "The most useful agent on my AI team can't change a single line of code.",
    body: [
      "The most useful agent on my AI team can't change a single line of code.",
      "It's my researcher. Before any developer agent builds something, the researcher reads the code involved and writes down the facts: what the page checks, what the fix would touch, what could break.",
      "The developer starts from what's actually there instead of guessing.",
      "When it's idle, it audits the app. In one night it found a crash, invite links sending families to the wrong gym, and a billing gap. All were caught before a customer noticed.",
      "Sometimes the best thing to give an AI is less power.",
    ],
  },
  {
    slug: "tests-that-lie",
    title: "Tests that lie",
    publishAt: "2026-11-24T10:00:00-05:00",
    linkedinUrl: "https://lnkd.in/p/eYWCVeBX",
    summary: "A passing test isn't proof of anything until you've seen it fail.",
    body: [
      "A passing test isn't proof of anything until you've seen it fail.",
      "My AI tester agent has one rule: delete the code the test is supposed to protect, then run the test. If it still passes, the test is worthless and gets rewritten.",
      "We've caught tests that passed for the wrong reason, like a duplicate check elsewhere quietly doing the work.",
      "AI writes tests fast. Make it prove they work.",
    ],
  },
  {
    slug: "the-changed-brief",
    title: "The changed brief",
    publishAt: "2026-11-17T10:00:00-05:00",
    linkedinUrl: "https://lnkd.in/p/eK2Qngir",
    summary: "One of my AI agents missed five fixes. The code wasn't the problem. The handoff was.",
    body: [
      "One of my AI agents missed five fixes last week. The code wasn't the problem.",
      "My planning agent edited a task after I'd already handed it to a developer agent. The developer had read the old version. Nobody knew they were working from different instructions.",
      "The rule now: a changed task is a new task. Every approval carries a fingerprint of the exact files I approved. If anything changes after my OK, the agent stops and asks again.",
      "With AI agents, the dangerous bugs often aren't in the code. They're in the handoffs.",
    ],
  },
  {
    slug: "coach-by-day",
    title: "Elite gymnastics coach by day. Manager of six AI coding agents by night.",
    publishAt: "2026-11-14T10:00:00-05:00",
    linkedinUrl: "https://lnkd.in/p/eN7bi5aG",
    summary: "Every athlete has one job, nobody competes without the coach's OK, and every fall becomes a drill. My AI agents work the same way.",
    body: [
      "I coach elite gymnasts. I also run a live gym-management app with real customer payments, built and maintained with a team of six AI coding agents.",
      "Coaching taught me the system: every athlete has one job in the routine, nobody competes without the coach's OK, and every fall becomes a drill.",
      "My agents work the same way. Each has a written role. None can hand work to another. Nothing ships without my approval. And every mistake becomes a rule.",
      "Over the next few weeks I'll share the rules, and the mistakes behind them.",
    ],
  },
  {
    slug: "nine-hours-idle",
    title: "My AI team sat idle for nine hours",
    publishAt: "2026-12-29T10:00:00-05:00",
    summary: "Nothing broke. The safety rules did exactly what I built them to do. That was the problem.",
    body: [
      "This week my AI team worked for one hour… then sat idle for nine.",
      "Nothing broke. The safety rules did exactly what I built them to do.",
      "One job needed my OK. I was asleep. So that window stopped and waited, and every job lined up behind it waited too. Two of my apps, 8–9 hours each, frozen by one question.",
      "In the gym, we never let one athlete's fall stop the whole practice. You spot them, note it, and keep the rotation moving. My AI team didn't know that yet.",
      "So this week I'm teaching it:",
      "→ Before I sleep, check that every job can run without me",
      "→ If something gets stuck, skip it and move on",
      "→ Hosting, payments, and money changes always wait for me",
      "→ Send me one summary in the morning",
      "The lesson: safety rules are only half the system. The plan has to work while you're away.",
      "What's one thing in your work that stops everything when you step away?",
    ],
  },
  {
    slug: "ai-said-not-ready",
    title: "I asked an AI to check my AI. It kept saying no.",
    publishAt: "2027-01-05T10:00:00-05:00",
    summary: "Each review found a new way an agent could skip a step I never approved. I'd rather lose a day than find the hole in production.",
    body: [
      "I asked an AI to check my AI's work.",
      "It said \"not ready\" six times in a row.",
      "Each time, it found a new way one of my agents could skip a step I never approved. Small gaps. The kind you only find if you go looking.",
      "I could have pushed it through on round two. It passed most of the tests. It looked done.",
      "But in gymnastics, \"looks done\" is how athletes get hurt. A skill isn't ready because you landed it once. It's ready when you can't find a way to miss it.",
      "So my rule now: the builder never grades its own work. A fresh reviewer, one that hasn't seen the build, checks every change that touches safety.",
      "The seventh review came back ready.",
      "Slower? Yes. But I'd rather lose a day than find the hole in production.",
      "Who checks your work before it goes live?",
    ],
  },
  {
    slug: "a-relayed-yes",
    title: "I said yes at 3 AM. My AI agent refused to listen.",
    publishAt: "2027-01-12T10:00:00-05:00",
    summary: "If one agent can pass along a yes, any agent can fake one.",
    body: [
      "I said yes at 3 AM. My AI agent refused to listen.",
      "And it was right.",
      "I approved a job, but my yes went through another agent first, my \"hub\" that passes messages around. When the worker agent saw it, it stopped and asked: did DeShaun say this, or did the hub?",
      "It couldn't tell. So it waited for me.",
      "Annoying at 8 AM? Very. But think about what it protects against. If one agent can pass along a yes, any agent can fake one.",
      "It's like a waiver at my gym. A parent signs it. Not their friend. Not the coach. The parent.",
      "The rule I built: my OK on anything risky (pushes, payments, money) has to be typed by me, in the window that's asking. No one can carry it for me.",
      "Where in your work does a \"yes\" get passed along without anyone checking who said it?",
    ],
  },
  {
    slug: "one-window",
    title: "I run six AI agents. I want to talk to one.",
    publishAt: "2027-01-19T10:00:00-05:00",
    summary: "One head coach agent I talk to, and it runs the rest, except the decisions that should stay mine.",
    body: [
      "I run six AI agents. I want to talk to one.",
      "Right now I still jump between windows: paste here, check there, answer a question somewhere else. That's not managing. That's running around.",
      "In my gym, I don't walk to every athlete during a rotation. I call it from one spot, and my coaches carry it out.",
      "So that's the goal for my AI team: one \"head coach\" agent I talk to, and it runs the rest.",
      "What I learned this week trying to get there:",
      "→ Most of the work can go through one window",
      "→ A few things should never be delegated: my OK on pushes, payments and money",
      "→ Delegating only works if the head coach tells you loudly when something's stuck",
      "One window for everything, except the decisions that should stay yours.",
      "What would you never let someone else approve for you?",
    ],
  },
  {
    slug: "busy-for-a-second",
    title: "A job sat for 80 minutes because my agent looked busy for one second",
    publishAt: "2027-01-26T10:00:00-05:00",
    summary: "No crash. No error. Just silence. The scariest bugs are the ones where nothing happens.",
    body: [
      "A job sat untouched for 80 minutes because my AI agent looked busy for one second.",
      "Here's what happened. I handed a job to my team. The system checked the worker, saw it \"working,\" and put the job in line instead of starting it.",
      "But the worker wasn't working. It had already finished. That \"busy\" flash came at exactly the wrong moment, and the line only gets checked when a job ends. Nothing was ending. So the job just sat there.",
      "No crash. No error. Just silence.",
      "Coaching taught me this one years ago: a quick glance isn't a check. You look twice before you decide an athlete is ready, or not.",
      "The fix:",
      "→ Look again a few seconds later before calling it \"busy\"",
      "→ If a job is waiting and the worker is idle, flag it within minutes",
      "The scariest bugs aren't the loud ones. They're the ones where nothing happens.",
      "What's quietly stuck in your system right now?",
    ],
  },
];

// Notes whose time has come, newest first.
export function publishedNotes(now: number = Date.now()): Note[] {
  return notes
    .filter((n) => Date.parse(n.publishAt) <= now)
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}

// The next note still to come, if any.
export function upcomingNote(now: number = Date.now()): Note | undefined {
  return notes
    .filter((n) => Date.parse(n.publishAt) > now)
    .sort((a, b) => Date.parse(a.publishAt) - Date.parse(b.publishAt))[0];
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York",
  });
}
