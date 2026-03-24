"use client";
import { motion } from "framer-motion";
import { scaleIn, stagger } from "../lib/animations";

import {
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiMongodb,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
} from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact color="#61DBFB" /> },
  { name: "Next.js", icon: <SiNextdotjs color="#000000" /> },
  { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
  { name: "Redux", icon: <SiRedux color="#764ABC" /> },
  { name: "Node.js", icon: <FaNodeJs color="#68A063" /> },
  { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
  { name: "Tailwind", icon: <SiTailwindcss color="#38BDF8" /> },
  { name: "SASS", icon: <SiSass color="#CD6799" /> },
  { name: "Bootstrap", icon: <SiBootstrap color="#7952B3" /> },
  { name: "GitHub", icon: <FaGithub color="#000000" /> },
];

export default function Skills() {
  return (
    <section className="px-6 md:px-20 py-24 bg-white text-black">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
      >
        <h2 className="text-4xl font-bold mb-12 text-center">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={scaleIn}
              whileHover={{
                scale: 1.07,
                y: -6,
              }}
              className="flex items-center gap-3 p-5 bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="text-2xl">
                {skill.icon}
              </div>

              <span className="font-semibold">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}