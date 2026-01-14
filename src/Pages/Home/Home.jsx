import React from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaExternalLinkSquareAlt,
  FaGithubAlt,
  FaGithubSquare,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Hero from "../../Components/Hero/Hero";
import { PROJECTS } from "../../data/projectsData";

// Standard Slow & Smooth Variants
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  viewport: { once: true },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true },
};

const Home = () => {
  const stats = [
    { label: "Projects Completed", value: "50+", color: "text-blue-500" },
    { label: "Years Experience", value: "3+", color: "text-[#4ADE80]" },
    { label: "Happy Clients", value: "100+", color: "text-cyan-500" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden  text-white">
      <Hero />

      {/* --- QUICK STATS --- */}
      <section className="py-24 ">
        <motion.div
          className="container mx-auto px-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="text-center group"
              >
                <h3
                  className={`text-3xl md:text-5xl font-black ${stat.color} mb-3 transition-transform group-hover:scale-110 duration-500`}
                >
                  {stat.value}
                </h3>
                <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Divider Bar */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent mb-8" />

      {/* --- FEATURED PROJECTS PREVIEW --- */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="initial"
            whileInView="whileInView"
            variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Featured <span className="text-[#4ADE80]">Work</span>
            </h2>
            <div className="w-24 h-2 bg-[#4ADE80] mx-auto rounded-full mb-8"></div>
            <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
              A curated selection of my recent full-stack applications and
              digital experiences.
            </p>
          </motion.div>

          {/* Grid Layout matching Projects.jsx */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
          >
            {PROJECTS.slice(0, 3).map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                whileHover={{ y: -10 }}
                className="group relative bg-white/[0.03] border border-white/10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:border-[#4ADE80]/40 shadow-2xl"
              >
                {/* Image Section */}
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-transparent z-10 opacity-80" />
                  <motion.img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  {/* Floating Action Buttons */}
                  <div className="absolute top-5 right-5 z-20 flex gap-2">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#0B0D11]/90 backdrop-blur-md border border-white/10 rounded-full text-white hover:text-[#4ADE80] hover:scale-110 transition-all shadow-xl"
                    >
                      <FaGithub size={18} />
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#0B0D11]/90 backdrop-blur-md border border-white/10 rounded-full text-white hover:text-[#4ADE80] hover:scale-110 transition-all shadow-xl"
                    >
                      <FaExternalLinkAlt size={16} />
                    </a>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <FaCode className="text-[#4ADE80] text-sm" />
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#4ADE80] transition-colors duration-300">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] uppercase tracking-[0.15em] font-black px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-gray-300 group-hover:border-[#4ADE80]/20 group-hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#4ADE80] text-[#4ADE80] font-bold rounded-lg hover:bg-[#4ADE80]/10 transition-all text-sm"
                    >
                      <FaExternalLinkSquareAlt size={14} />
                      Live Link
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/10 text-white font-black rounded-xl hover:bg-white/5 transition-all text-xs uppercase tracking-widest"
                    >
                      <FaGithubSquare size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Button Area */}
          <motion.div {...fadeUp} className="text-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-4 px-12 py-5 border border-white/10 rounded-full  hover:text-[#4ADE80] transition-all duration-500 font-black uppercase tracking-[0.2em] text-xs"
            >
              Explore All Projects
              <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-32 relative">
        <div className="absolute inset-0  pointer-events-none" />
        <motion.div
          className="container mx-auto px-4 text-center relative z-10"
          initial="initial"
          whileInView="whileInView"
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight leading-none">
            Have a project <br />{" "}
            <span className="italic text-[#4ADE80]">in mind?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-14 max-w-2xl mx-auto font-medium">
            I'm currently looking for new opportunities and fresh challenges.
            Let's create something extraordinary together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#4ADE80] text-[#0B0D11] rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_15px_40px_rgba(74,222,128,0.15)] hover:shadow-none hover:scale-95 transition-all duration-500"
          >
            Get In Touch <FaArrowRight className="text-xs" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
