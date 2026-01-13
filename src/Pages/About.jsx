import React from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaTarget,
  FaHeart,
} from "react-icons/fa";

// Slow & Smooth Animation Variants
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } },
};

const About = () => {
  const highlights = [
    {
      icon: FaBriefcase,
      title: "Full Stack Developer",
      description:
        "Building scalable web applications with React, Node.js, and modern cloud technologies.",
    },
    {
      icon: FaTarget,
      title: "Problem Solver",
      description:
        "I love breaking down complex problems and creating elegant, efficient solutions.",
    },
    {
      icon: FaHeart,
      title: "Passionate Learner",
      description:
        "Exploring new technologies and best practices to stay at the forefront of development.",
    },
    {
      icon: FaGraduationCap,
      title: "Continuous Growth",
      description:
        "Committed to learning, mentoring, and contributing to the developer community.",
    },
  ];

  return (
    <motion.main
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="min-h-screen pt-24 pb-16 px-4 max-w-7xl mx-auto"
    >
      {/* --- HERO SECTION --- */}
      <section className="mb-24">
        <motion.div
          variants={fadeUp}
          className="mb-12 text-center lg:text-left"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            About <span className="text-[#4ADE80]">Me</span>
          </h1>
          <div className="w-24 h-1.5 bg-[#4ADE80] rounded-full mx-auto lg:mx-0"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Main Content */}
          <motion.div
            variants={staggerContainer}
            className="lg:col-span-2 space-y-8"
          >
            <motion.div
              variants={fadeUp}
              className="text-xl text-gray-400 leading-relaxed space-y-6"
            >
              <p>
                Hi! I'm{" "}
                <span className="font-bold text-white italic underline decoration-[#4ADE80]/40">
                  Irfan Rakib
                </span>
                , a passionate full-stack developer with a commitment to
                creating exceptional digital experiences.
              </p>
              <p>
                My journey in tech evolved from a simple curiosity into a career
                building applications that solve real-world problems. I believe
                clean code is a form of art.
              </p>
              <p>
                When I'm not coding, I'm contributing to open-source or
                mentoring. I'm always eager to take on new challenges and grow
                both as a developer and as a person.
              </p>
            </motion.div>

            {/* Core Values */}
            <motion.div
              variants={fadeUp}
              className="pt-12 border-t border-white/10"
            >
              <h2 className="text-3xl font-bold mb-8 text-white">
                What I Value
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Clean, maintainable architecture",
                  "User-centric design patterns",
                  "Collaborative knowledge sharing",
                  "Performance-first development",
                ].map((value, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-white/2 border border-white/5 rounded-xl"
                  >
                    <span className="w-2 h-2 bg-[#4ADE80] rounded-full shrink-0 shadow-[0_0_8px_#4ADE80]"></span>
                    <span className="text-gray-300 text-sm">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Side Info Card */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <div className="bg-white/3 border border-white/10 rounded-3xl p-8 sticky top-28 backdrop-blur-sm shadow-2xl">
              <h3 className="text-xl font-bold mb-8 text-[#4ADE80]">
                Quick Facts
              </h3>
              <div className="space-y-6">
                {[
                  { label: "Location", val: "Bangladesh" },
                  { label: "Experience", val: "2+ Years" },
                  { label: "Timezone", val: "GMT+6" },
                ].map((fact, i) => (
                  <div key={i}>
                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">
                      {fact.label}
                    </p>
                    <p className="text-lg font-medium text-white">{fact.val}</p>
                  </div>
                ))}
                <div className="pt-4">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#4ADE80]/10 text-[#4ADE80] rounded-full text-xs font-bold uppercase tracking-widest border border-[#4ADE80]/20">
                    <span className="w-2 h-2 bg-[#4ADE80] rounded-full animate-pulse"></span>
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- HIGHLIGHTS SECTION --- */}
      <section className="mb-24">
        <motion.div variants={fadeUp} className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Expertise
          </h2>
          <div className="w-16 h-1 bg-[#4ADE80] rounded-full"></div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
                className="p-8 bg-white/2 border border-white/10 rounded-3xl transition-colors duration-500 group"
              >
                <div className="mb-6 w-12 h-12 flex items-center justify-center bg-[#4ADE80]/10 rounded-2xl">
                  <Icon className="text-2xl text-[#4ADE80] group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* --- CTA SECTION --- */}
      <motion.section
        variants={fadeUp}
        className="relative overflow-hidden p-12 md:p-20 bg-linear-to-br from-[#4ADE80]/20 to-transparent border border-[#4ADE80]/30 rounded-[3rem] text-center"
      >
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Let's Create Something <span className="italic">Amazing</span>
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
            Whether you have a specific project in mind or just want to explore
            the possibilities of tech, I'm here to help.
          </p>
          <motion.a
            href="mailto:irfanrakib756@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-5 bg-[#4ADE80] text-[#0B0D11] rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(74,222,128,0.3)]"
          >
            Get In Touch
          </motion.a>
        </div>
      </motion.section>
    </motion.main>
  );
};

export default About;
