import React from "react";
import { motion } from "framer-motion";
import RestAPI from "../../src/assets/Rest- API icon.png";
import {
  FaReact,
  FaNode,
  FaGitAlt,
  FaFigma,
  FaDocker,
  FaHtml5,
  FaJs,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// Slow & Smooth Variants
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, icon: FaReact, color: "text-blue-400" },
        {
          name: "Tailwind CSS",
          level: 90,
          icon: SiTailwindcss,
          color: "text-cyan-400",
        },
        { name: "JavaScript", level: 90, icon: FaJs, color: "text-yellow-400" },
        {
          name: "HTML/CSS",
          level: 95,
          icon: FaHtml5,
          color: "text-orange-400",
        },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 88, icon: FaNode, color: "text-green-400" },
        {
          name: "Express.js",
          level: 85,
          icon: SiExpress,
          color: "text-gray-300",
        },
        {
          name: "MongoDB",
          level: 87,
          icon: SiMongodb,
          color: "text-green-600",
        },
        {
          name: "REST APIs",
          level: 92,
          icon: RestAPI, // FIX: Passed directly as a variable/string
          color: "text-purple-400",
        },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 88, icon: FaGitAlt, color: "text-red-500" },
        { name: "Docker", level: 75, icon: FaDocker, color: "text-blue-500" },
        { name: "Figma", level: 80, icon: FaFigma, color: "text-purple-400" },
        { name: "VS Code", level: 95, icon: VscVscode, color: "text-blue-500" },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          My <span className="text-[#4ADE80]">Skills</span>
        </h1>
        <div className="w-24 h-1.5 bg-[#4ADE80] rounded-full"></div>
      </motion.div>

      {/* Skill Categories */}
      <div className="space-y-20">
        {skillCategories.map((category, idx) => (
          <SkillCategory key={idx} category={category} />
        ))}
      </div>

      <AdditionalSkillsSection />
    </div>
  );
};

const SkillCategory = ({ category }) => (
  <motion.div
    initial="initial"
    whileInView="animate"
    viewport={{ once: true, margin: "-50px" }}
    variants={staggerContainer}
  >
    <motion.h2
      variants={fadeUp}
      className="text-3xl font-bold mb-10 text-white flex items-center gap-4"
    >
      {category.title}
      <div className="flex-1 h-px bg-white/10"></div>
    </motion.h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {category.skills.map((skill, sidx) => (
        <motion.div
          key={sidx}
          variants={fadeUp}
          whileHover={{ y: -5 }}
          className="p-8 bg-white/2 border border-white/5 rounded-3xl backdrop-blur-sm"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-white/5 rounded-2xl flex items-center justify-center min-w-[56px] min-h-[56px]">
              {skill.icon ? (
                // FIX: Check if the icon is a component (function) or a path (string)
                typeof skill.icon === "string" ? (
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <skill.icon className={`text-3xl ${skill.color}`} />
                )
              ) : (
                <div className="w-8 h-8 rounded-full bg-gray-500/20" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{skill.name}</h3>
              <p className="text-[#4ADE80] text-sm font-mono">
                {skill.level}% Proficiency
              </p>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              transition={{
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
              className="h-full bg-linear-to-r from-[#4ADE80] to-cyan-400 rounded-full shadow-[0_0_10px_#4ADE8050]"
            />
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const AdditionalSkillsSection = () => {
  const skills = [
    "Responsive Design",
    "UI/UX",
    "Problem Solving",
    "Team Collaboration",
    "Agile",
    "Web Security",
  ];

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeUp}
      className="mt-24 p-12 bg-linear-to-br from-white/3 to-transparent border border-white/10 rounded-3xl"
    >
      <h2 className="text-2xl font-bold mb-8 text-white">
        Soft Skills & Competencies
      </h2>
      <div className="flex flex-wrap gap-4">
        {skills.map((skill, idx) => (
          <motion.span
            key={idx}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(74, 222, 128, 0.2)",
            }}
            className="px-6 py-3 bg-white/5 text-gray-300 border border-white/10 rounded-full text-sm font-medium transition-colors"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;
