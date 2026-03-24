"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 md:px-20">

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-12 items-center w-full"
      >

        {/* LEFT CONTENT */}
        <div>
          <motion.p
            variants={fadeUp}
            className="text-gray-400 font-semibold"
          >
            Frontend Software Developer
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold leading-tight mt-4"
          >
            I build
            <span className="text-cyan-400"> scalable </span>
            web experiences
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-gray-400 leading-7 max-w-lg"
          >
            4+ years of experience building high-performance, production-ready
            applications using React.js and Next.js. I focus on clean
            architecture, scalability, and delivering real-world solutions.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-4 mt-8"
          >
            {/* VIEW WORK */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-cyan-400 text-black rounded-md font-medium"
            >
              View Work
            </motion.a>

            {/* VIEW RESUME */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-gray-600 rounded-md"
            >
              View Resume
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <Image
              src="/sandeep.jpg"
              alt="Sandeep Kumar"
              fill
              className="rounded-full object-cover border-4 border-cyan-400 shadow-lg"
              priority
            />
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}