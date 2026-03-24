"use client";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/animations";

export default function Experience() {
  return (
    <section className="px-6 md:px-20 py-24">
      <h2 className="text-4xl font-bold mb-16">Experience</h2>

      <div className="relative border-l border-gray-800 pl-8 space-y-16">

        {/* ITEM */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* DOT */}
          <div className="absolute -left-[40px] top-2 w-4 h-4 bg-cyan-400 rounded-full" />

          <h3 className="text-2xl font-semibold">
            SmartInfo Care Solutions
          </h3>

          <p className="text-gray-400 mt-1 font-semibold">
            Software Engineer • Jan 2022 – Present
          </p>

          <ul className="mt-6 space-y-3 text-gray-400 leading-7">
            <li>
              • Developed scalable web applications using React.js and Next.js,
              improving performance and user experience across multiple products.
            </li>

            <li>
              • Architected role-based access systems to manage dynamic user
              journeys and permissions across platforms.
            </li>

            <li>
              • Integrated REST APIs and implemented real-time features using
              WebSockets for seamless data updates.
            </li>

            <li>
              • Implemented Stripe payment integration for subscription and
              booking workflows.
            </li>

            <li>
              • Designed reusable component architecture using TypeScript and
              Redux Toolkit, reducing development time and improving code quality.
            </li>

            <li>
              • Optimized application performance using lazy loading, code
              splitting, and memoization techniques.
            </li>
          </ul>
        </motion.div>

        {/* ITEM */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* DOT */}
          <div className="absolute -left-[40px] top-2 w-4 h-4 bg-cyan-400 rounded-full" />

          <h3 className="text-2xl font-semibold">
            Base2Brand
          </h3>

          <p className="text-gray-400 mt-1 font-semibold">
            Web Developer • Jan 2021 – Dec 2021
          </p>

          <ul className="mt-6 space-y-3 text-gray-400 leading-7">
            <li>
              • Built responsive websites using HTML, CSS, Bootstrap, and
              JavaScript.
            </li>

            <li>
              • Customized WordPress and Shopify themes to deliver dynamic and
              user-friendly solutions.
            </li>

            <li>
              • Converted design mockups into pixel-perfect UI components.
            </li>

            <li>
              • Improved website performance and responsiveness across devices.
            </li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}