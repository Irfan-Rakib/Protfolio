import React, { useEffect } from "react";
import { useParams, Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowLeft,
  FaCheckCircle,
  FaRocket,
  FaTools,
} from "react-icons/fa";

// Animation Variants
const slowFadeUp = {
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

const ProjectDetail = () => {
  const { id } = useParams();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectsData = {
    1: {
      name: "E-Commerce Platform",
      fullDescription:
        "This e-commerce platform is a complete shopping solution with features like product catalog, advanced search, shopping cart, and secure checkout. Built with scalability in mind using the MERN stack.",
      image: "https://via.placeholder.com/1200x600?text=Ecommerce+Platform",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Stripe",
        "JWT",
        "Tailwind",
      ],
      liveLink: "https://example.com",
      githubLink: "https://github.com",
      challenges: [
        "Implementing secure payment gateway integration with Stripe",
        "Optimizing product search and filtering with large datasets",
        "Managing complex state with multiple shopping cart operations",
      ],
      improvements: [
        "Add AI-powered recommendations",
        "Implement PWA features",
        "Add multi-language support",
      ],
      duration: "4 months",
      role: "Full Stack Developer",
    },
    // ... other projects (2, 3) remain the same
  };

  const project = projectsData[id];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold mb-6">Project Not Found</h1>
          <Link
            to="/projects"
            className="btn btn-primary bg-[#4ADE80] text-[#0B0D11] border-none"
          >
            Back to Projects
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      className="min-h-screen py-16 px-4 max-w-7xl mx-auto"
    >
      {/* Back Button */}
      <motion.div variants={slowFadeUp} className="mb-10">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-gray-400 hover:text-[#4ADE80] transition-colors"
        >
          <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" />
          <span>Back to Projects</span>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div variants={slowFadeUp} className="mb-12">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          {project.name.split(" ")[0]}{" "}
          <span className="text-[#4ADE80]">
            {project.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>
        <div className="flex gap-4 text-sm font-mono text-gray-500 uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <FaTools className="text-[#4ADE80]" /> {project.role}
          </span>
          <span>•</span>
          <span>{project.duration}</span>
        </div>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl"
      >
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-100 md:h-150 object-cover"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-16">
          <motion.section variants={slowFadeUp}>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              About Project
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed font-light">
              {project.fullDescription}
            </p>
          </motion.section>

          {/* Tech Stack */}
          <motion.section variants={slowFadeUp}>
            <h2 className="text-2xl font-bold mb-6">Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>

          {/* Challenges & Improvements */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            <motion.div variants={slowFadeUp}>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-orange-400">
                <FaRocket /> Challenges
              </h3>
              <ul className="space-y-4">
                {project.challenges.map((c, i) => (
                  <li
                    key={i}
                    className="p-4 bg-white/2 border-l-2 border-orange-400/50 text-gray-400 text-sm"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={slowFadeUp}>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#4ADE80]">
                <FaCheckCircle /> Future Scalability
              </h3>
              <ul className="space-y-4">
                {project.improvements.map((im, i) => (
                  <li
                    key={i}
                    className="p-4 bg-white/2 border-l-2 border-[#4ADE80]/50 text-gray-400 text-sm"
                  >
                    {im}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column - Sidebar */}
        <motion.div variants={slowFadeUp} className="h-fit lg:sticky lg:top-24">
          <div className="bg-white/3 border border-white/10 p-8 rounded-4xl backdrop-blur-md">
            <h3 className="text-xl font-bold mb-8">Links & Deployment</h3>
            <div className="space-y-4">
              <a
                href={project.liveLink}
                target="_blank"
                className="w-full py-4 bg-[#4ADE80] text-[#0B0D11] rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all"
              >
                <FaExternalLinkAlt /> Live Preview
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
              >
                <FaGithub /> Source Code
              </a>
            </div>

            <div className="mt-10 p-6 bg-[#4ADE80]/5 rounded-2xl border border-[#4ADE80]/10 text-center">
              <p className="text-sm text-gray-400 mb-4">
                Want to discuss this project or start a new one?
              </p>
              <Link
                to="/contact"
                className="text-[#4ADE80] font-bold hover:underline"
              >
                Let's talk →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
