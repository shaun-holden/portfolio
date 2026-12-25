"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// ─── Websites I've built ──────────────────────────────────────────────────────
// Live business sites. Add a screenshot to public/websites/ and set `image`
// to show it; without one, the card shows its gradient.
const sites = [
  {
    title: "Top Notch Training Gym",
    description:
      "Gymnastics and tumbling gym in Lilburn, GA: programs, teams, camps, trial class booking, and links to the gym's app and parent portal.",
    url: "https://www.tntgym.org/",
    domain: "tntgym.org",
    image: "/websites/tntgym.png",
    gradient: "from-rose-500 via-red-500 to-orange-500",
  },
  {
    title: "Holden Foundation for Kids Sports",
    description:
      "Youth sports nonprofit: mission, programs, scholarships, volunteer and partner sign-up, and online donations through Stripe.",
    url: "https://holdenfoundationforkidssports.com/",
    domain: "holdenfoundationforkidssports.com",
    image: "/websites/holden-foundation.png",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    title: "Sophisticated Signatures",
    description:
      "Mobile notary and loan signing service in Jacksonville, FL, with online booking, add-ons, scheduling and payment.",
    url: "https://sophisticatedsignatures.com/",
    domain: "sophisticatedsignatures.com",
    image: "/websites/sophisticated-signatures.png",
    gradient: "from-slate-700 via-slate-800 to-gray-900",
  },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export default function Websites() {
  return (
    <section id="websites" className="bg-white pb-28 px-6">
      <div className="mx-auto max-w-6xl">

        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Websites I&apos;ve built
          </h2>
          <p className="mt-3 text-lg text-gray-500">
            Live sites for real businesses and organizations.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {sites.map((site) => (
            <motion.a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className={`relative aspect-video overflow-hidden ${site.image ? "" : `flex items-center justify-center bg-gradient-to-br ${site.gradient}`}`}>
                {site.image ? (
                  <Image
                    src={site.image}
                    alt={`${site.title} homepage`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <span className="px-6 text-center text-2xl font-bold text-white/90">{site.title}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{site.title}</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-500">{site.description}</p>
                <span className="flex items-center gap-1.5 border-t border-gray-100 pt-4 text-sm font-semibold text-indigo-500 group-hover:text-indigo-700">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                  Visit {site.domain}
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
