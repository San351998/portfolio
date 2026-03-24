"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const projects = [
  {
    title: "Stay Boonies",
    desc: "A full-scale role-based property rental platform where hosts manage listings, guests book stays, and admins oversee operations. Built dynamic dashboards, booking workflows, and scalable API integrations.",
    tech: ["Next.js", "TypeScript", "Tailwind", "REST APIs"],
    link: "https://stay.boonies.in/",
  },
  {
    title: "Hub Pilot",
    desc: "A community-driven platform supporting multiple communities with role-based access. Pilots can create and manage sessions, while members can explore and join free or paid sessions.",
    tech: ["Next.js", "Redux", "Stripe", "Node.js"],
    link: "https://hub-pilot-frontend.vercel.app/login",
  },
  {
    title: "Opus Roaster",
    desc: "A job portal platform enabling employers to post openings and connect with candidates. Includes job listings, filtering, authentication, and responsive UI workflows.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    title: "ScholarAthLead",
    desc: "A non-profit training platform focused on youth development through structured climbing programs. Designed session flows and engagement-based UI experiences.",
    tech: ["React", "Next.js", "Responsive UI"],
    link: "https://scholarathlead.com/",
  },
];

export default function Projects() {
  return (
    <section className="px-6 md:px-20 py-24 bg-[#0d0d0d]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
      >
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-bold mb-16 text-white"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((p) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              variants={fadeUp}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: "0px 20px 40px rgba(0,0,0,0.6)",
              }}
              className="p-8 bg-gradient-to-br from-[#111] to-[#1a1a1a]
              border border-gray-800 rounded-2xl transition group"
            >
              {/* TITLE */}
              <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition">
                {p.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-400 mt-4 leading-6">
                {p.desc}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mt-6">
                {p.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-[#222] rounded-full text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* LINK TEXT */}
              <p className="mt-6 text-sm text-cyan-400">
                View Project →
              </p>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}