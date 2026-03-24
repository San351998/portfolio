"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import { fadeUp } from "../lib/animations";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-20 py-24 bg-gradient-to-b from-[#0d0d0d] to-black"
    >
      <motion.div
        variants={fadeUp} 
        initial="hidden"
        whileInView="show"
        className="max-w-3xl mx-auto text-center"
      >
        {/* TITLE */}
        <h2 className="text-4xl font-bold text-white">
          Let’s Connect
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-400 mt-4 text-lg">
          Open to Frontend roles and exciting opportunities.
        </p>

        {/* CARD */}
        <div className=" p-8  rounded-2xl shadow-lg">

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            {/* EMAIL */}
            <motion.a
              href="mailto:sandeepvashisht328@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 px-6 py-3 bg-cyan-400 text-black rounded-md font-medium"
            >
              <FaEnvelope />
              Email Me
            </motion.a>

            {/* LINKEDIN */}
            <motion.a
              href="https://www.linkedin.com/in/sandeep-kumar-0880541b7/"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 px-6 py-3 border border-gray-600 text-white rounded-md hover:bg-white hover:text-black transition"
            >
              <FaLinkedin />
              LinkedIn
            </motion.a>

          </div>
        </div>
      </motion.div>
    </section>
  );
}