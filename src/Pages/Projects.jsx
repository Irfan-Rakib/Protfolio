import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";
import { Link } from "react-router";
import { PROJECTS } from "../data/projectsData";

// Slow & Smooth Variants
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } },
};

const Projects = () => {
  const projects = PROJECTS;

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
          Recent <span className="text-[#4ADE80]">Work</span>
        </h1>
        <div className="w-24 h-1.5 bg-[#4ADE80] rounded-full mx-auto lg:mx-0 mb-6"></div>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
          A selection of projects where I've turned complex problems into
          simple, beautiful digital solutions.
        </p>
      </motion.div>

      {/* --- PROJECTS GRID --- */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </div>
  );
};

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -10 }}
      className="group relative bg-white/2 border border-white/10 rounded-4xl overflow-hidden hover:border-[#4ADE80]/40 transition-all duration-500"
    >
      {/* Image Section */}
      <div className="h-60 overflow-hidden relative">
        <div className="absolute inset-0 bg-linear-to-t from-[#0B0D11] to-transparent z-10 opacity-60" />
        <motion.img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <a
            href={project.githubLink}
            target="_blank"
            className="p-3 bg-[#0B0D11]/80 backdrop-blur-md rounded-full text-white hover:text-[#4ADE80] transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={project.liveLink}
            target="_blank"
            className="p-3 bg-[#0B0D11]/80 backdrop-blur-md rounded-full text-white hover:text-[#4ADE80] transition-colors"
          >
            <FaExternalLinkAlt size={16} />
          </a>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8">
        <div className="flex items-center gap-2 mb-2">
          <FaCode className="text-[#4ADE80] text-sm" />
          <h2 className="text-2xl font-bold text-white group-hover:text-[#4ADE80] transition-colors">
            {project.name}
          </h2>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links Section */}
        <div className="flex gap-4 items-center">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#4ADE80] text-[#4ADE80] font-bold rounded-lg hover:bg-[#4ADE80]/10 transition-all text-sm"
          >
            <FaExternalLinkAlt size={14} />
            Live Link
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#4ADE80] text-[#4ADE80] font-bold rounded-lg hover:bg-[#4ADE80]/10 transition-all text-sm"
          >
            <FaGithub size={14} />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
