import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaAward,
  FaSchool,
  FaCertificate,
  FaChevronDown,
} from "react-icons/fa";

// Smooth Animation Variants
const containerVariants = {
  animate: { transition: { staggerChildren: 0.2 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Business Adminstration",
      field: "School of Business",
      school: "Bangladesh Islami University",
      duration: "",
      grade: "",
      achievements: [
        "Dean's List for 2 consecutive years",
        "Best Project Award 2025",
        // "Core Team Member of Coding Club",
      ],
    },
    {
      degree: "Higher Secondary Certificate",
      field: "School of Science",
      school: "Govt. Tolaram College",
      duration: "2020 - 2022",
      grade: "GPA: 5.00/5.00",
      achievements: [
        // "Completed 50+ projects",
        "100% course completion",
        "Top performer in cohort",
      ],
    },
  ];

  const certifications = [
    {
      name: "Complete Web Development Bootcamp",
      issuer: "Programming Hero",
      date: "2025",
    },
    {
      name: "Cyber Hygiene Training Program",
      issuer: "The Asia Foundation & SAJIDA Foundation",
      date: "2025",
    },
    {
      name: "Small Business Management Course",
      issuer: "As-Sunnah Skill Development Institute",
      date: "2024",
    },
    {
      name: "Digital Marketing",
      issuer: "Youth Development Authority",
      date: "2024",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      {/* --- HEADER --- */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mb-16 text-center lg:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          My <span className="text-[#4ADE80]">Education</span>
        </h1>
        <div className="w-24 h-1.5 bg-[#4ADE80] rounded-full mx-auto lg:mx-0"></div>
      </motion.div>

      {/* --- ACADEMIC TIMELINE --- */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="mb-24"
      >
        <h2 className="text-3xl font-bold mb-10 text-gray-400">
          Academic Background
        </h2>
        <div className="space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ x: 10 }}
              className="p-8 bg-white/2 border border-white/10 rounded-4xl hover:border-[#4ADE80]/40 transition-colors relative overflow-hidden group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#4ADE80] transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-[#4ADE80] font-medium">{edu.field}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-400 bg-white/5 px-4 py-2 rounded-full w-fit">
                  <FaCalendarAlt className="text-[#4ADE80]" />
                  <span className="text-sm">{edu.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 text-gray-400 mb-8">
                <div className="flex items-center gap-2">
                  <FaSchool className="text-gray-500" /> {edu.school}
                </div>
                <div className="px-3 py-1 rounded bg-white/5 text-xs font-bold tracking-widest uppercase">
                  {edu.grade}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="flex items-center gap-2 font-semibold text-gray-200">
                  <FaAward className="text-yellow-500" /> Key Achievements
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-400">
                  {edu.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm leading-relaxed"
                    >
                      <span className="text-[#4ADE80] mt-1">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* --- CERTIFICATIONS GRID --- */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="mb-24"
      >
        <h2 className="text-3xl font-bold mb-10 text-gray-400">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="p-6 bg-white/2 border border-white/10 rounded-2xl flex flex-col justify-between hover:bg-white/4 transition-all"
            >
              <div>
                <FaCertificate className="text-3xl text-[#4ADE80] mb-4" />
                <h3 className="text-lg font-bold mb-1 leading-tight">
                  {cert.name}
                </h3>
                <p className="text-sm text-gray-500 mb-6">{cert.issuer}</p>
              </div>
              <div className="text-xs text-gray-600 font-mono tracking-tighter">
                ISSUED: {cert.date}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* --- SKILLS/LEARNING PATH --- */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeUp}
        className="p-10 bg-linear-to-br from-[#4ADE80]/10 to-transparent border border-[#4ADE80]/20 rounded-[2.5rem] text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Continuous Learning</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Currently mastering Next.js 14, Kubernetes, and Advanced System
          Design.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {["TypeScript", "GraphQL", "Next.js", "Docker", "DevOps"].map(
            (skill, i) => (
              <motion.span
                key={i}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#4ADE80",
                  color: "#0B0D11",
                }}
                className="px-6 py-2 border border-white/10 rounded-full text-sm font-semibold transition-all cursor-default"
              >
                {skill}
              </motion.span>
            )
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Education;
