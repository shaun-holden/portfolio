"use client";

import { motion } from "framer-motion";

// ─── AI Team Setup ────────────────────────────────────────────────────────────
// The service where I set up and train a multi-agent AI coding team for a
// client: the same setup I use to build and run my own apps.

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

// Public write-up of how my own AI team works.
const WRITEUP_URL = "https://claude.ai/artifact/4qCimdFNe6Bhsk9qPEmhLk";

// The agents on each team, shown as a quick strip.
const roles = [
  { name: "Hub",    job: "The one window you talk to" },
  { name: "Coach",  job: "Plans the work and writes briefs" },
  { name: "Devs",   job: "Build features side by side" },
  { name: "Shell",  job: "Tests, merges and ships with your OK" },
  { name: "Reader", job: "Studies the code before work starts" },
];

const packages = [
  {
    title: "Team Setup",
    price: "$1,500",
    priceSuffix: "– $2,500",
    billingNote: "one-time",
    tagline: "Your own AI coding team, set up on your project.",
    features: [
      "Hub, Coach, developer, Shell and Reader agents",
      "Shared rules every agent follows",
      "Safety checks: nothing ships without your OK",
      "Testing built into every change",
      "Set up on your codebase",
    ],
    featured: false,
  },
  {
    title: "Setup + Training",
    price: "$3,500",
    priceSuffix: "– $6,000",
    billingNote: "one-time",
    tagline: "The setup, plus hands-on training to run it yourself.",
    features: [
      "Everything in Team Setup",
      "Live sessions running real work with you",
      "How to plan, approve and ship safely",
      "Overnight and away routines",
      "A written playbook for your team",
    ],
    featured: true,
    badge: "Best Value",
  },
  {
    title: "Monthly Support",
    price: "$300",
    priceSuffix: "– $600",
    billingNote: "per month",
    tagline: "Keep your team sharp as you grow.",
    features: [
      "Up to 4 hours a month",
      "Updates to the shared rules and checks",
      "Help when something gets stuck",
      "Advice on new tools as they appear",
    ],
    featured: false,
  },
];

export default function AITeam() {
  return (
    <section id="ai-team" className="bg-gray-50 py-28 px-6">
      <div className="mx-auto max-w-6xl">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <motion.div
          className="mb-14 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-500">
            AI Team Setup
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Get an AI coding team that works like mine
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            I build and run live apps, including ones that take real payments, with a team of AI agents.
            Each agent has one job, every change is tested, and nothing goes live without your OK.
            I&apos;ll set up the same team for you.
          </p>
          <a
            href={WRITEUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-500 transition-colors hover:text-indigo-700"
          >
            See how my team works
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* ── Team strip ─────────────────────────────────────────────────── */}
        <motion.ol
          className="mb-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {roles.map((r, i) => (
            <motion.li
              key={r.name}
              variants={fadeUp}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-bold text-gray-900">{r.name}</span>
                <span className="block text-sm text-gray-500">{r.job}</span>
              </span>
            </motion.li>
          ))}
        </motion.ol>

        {/* ── Packages ───────────────────────────────────────────────────── */}
        <motion.div
          className="grid items-start gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {packages.map((p) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`relative flex flex-col gap-5 rounded-2xl p-8 ${
                p.featured
                  ? "bg-indigo-500 text-white shadow-xl shadow-indigo-200 md:-translate-y-2"
                  : "border border-gray-200 bg-white text-gray-900 shadow-sm"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow">
                  {p.badge}
                </span>
              )}
              <div>
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className={`mt-1 text-sm ${p.featured ? "text-white/80" : "text-gray-500"}`}>{p.tagline}</p>
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
                  <span className={`text-xl font-bold ${p.featured ? "text-white/80" : "text-gray-400"}`}>{p.priceSuffix}</span>
                </div>
                <span className={`text-xs font-medium ${p.featured ? "text-white/70" : "text-gray-400"}`}>{p.billingNote}</span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-sm ${p.featured ? "text-white/90" : "text-gray-600"}`}>
                    <svg className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-white" : "text-indigo-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={`/contact?package=${encodeURIComponent(`AI ${p.title}`)}`}
                className={`mt-auto block rounded-xl py-3.5 text-center text-sm font-semibold transition-colors ${
                  p.featured
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "border border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white"
                }`}
              >
                Let&apos;s talk
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-12 text-center text-sm text-gray-500">
          Prices depend on your project and how many apps the team covers.{" "}
          <a href="/contact" className="font-semibold text-indigo-500 underline underline-offset-4">
            Tell me about yours
          </a>{" "}
          for a quote.
        </p>

      </div>
    </section>
  );
}
