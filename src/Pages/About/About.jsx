import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaHeart, FaGamepad } from "react-icons/fa";
import photo from "../../assets/Img-dev2.jpg";
import Skills from "../Skills";

const About = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen py-16 bg-transparent">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold mb-2 text-white">About Me</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-emerald-400 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300">
                <img
                  src={photo}
                  alt="Profile"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-bold mb-6 text-white"
            >
              Full Stack Developer
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Hello! I'm a passionate full-stack developer with a love for
                creating beautiful, functional web applications. My journey in
                programming started with a curiosity about how things work, and
                it has evolved into a professional career spanning 3+ years.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-400">
                I specialize in building responsive web applications using
                modern technologies like React, Node.js, MongoDB, Express.js,
                Firebase and Tailwind CSS. I enjoy the entire development
                process, from concept and design to implementation and
                deployment. What drives me is the opportunity to solve complex
                problems and deliver value to users.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                When I'm not coding, you can find me playing badminton,
                exploring new technologies, reading tech blogs, or contributing
                to open-source projects. I believe in continuous learning and
                staying updated with the latest industry trends.
              </p>
            </motion.div>

            {/* Personality Highlights (Cards) */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8"
            >
              <div className="p-6 bg-white/2 backdrop-blur-md border border-white/10 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer group">
                <FaCode className="text-3xl text-blue-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2 text-white">
                  Problem Solver
                </h3>
                <p className="text-sm text-gray-400">
                  Love tackling complex challenges
                </p>
              </div>

              <div className="p-6 bg-white/2 backdrop-blur-md border border-white/10 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer group">
                <FaHeart className="text-3xl text-red-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2 text-white">
                  Detail Oriented
                </h3>
                <p className="text-sm text-gray-400">
                  Passionate about clean code
                </p>
              </div>

              <div className="p-6 bg-white/2 backdrop-blur-md border border-white/10 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer group">
                <FaGamepad className="text-3xl text-purple-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2 text-white">
                  Lifelong Learner
                </h3>
                <p className="text-sm text-gray-400">
                  Always exploring new tech
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <Skills />

        {/* Hobbies Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 p-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-white">
            Hobbies & Interests
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Traveling Card */}
            <div className="p-5 bg-white/2 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-500 hover:border-emerald-500/50 hover:-translate-y-2 cursor-pointer group">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-white">Wanderlust</h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                <span className="text-emerald-400 font-medium">
                  "Traveling"
                </span>{" "}
                I explore new cultures and landscapes to recharge my creativity
                and gain fresh perspectives on life and problem-solving.
              </p>
            </div>

            {/* Technology Card */}
            <div className="p-5 bg-white/2 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-500 hover:border-blue-500/50 hover:-translate-y-2 cursor-pointer group">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m18 16 4-4-4-4" />
                    <path d="m6 8-4 4 4 4" />
                    <path d="m14.5 4-5 16" />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-white">Technology</h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                I am committed to lifelong learning, constantly exploring
                emerging frameworks and tech trends to engineer scalable and
                efficient digital solutions.
              </p>
            </div>

            {/* Open Source Card */}
            <div className="p-5 bg-white/2 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-500 hover:border-cyan-500/50 hover:-translate-y-2 cursor-pointer group">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-white">Open Source</h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                I actively contribute to the developer community by sharing
                knowledge and collaborating on projects to build better software
                for everyone.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
