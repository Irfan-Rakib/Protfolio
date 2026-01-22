import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { Facebook, Github, Linkedin } from "lucide-react";
import photo from "../../assets/pho.png";
import { FaArrowRight, FaFileDownload } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";

const Hero = () => {
  const socialLinks = [
    { icon: Github, url: "https://github.com/Irfan-Rakib" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/rakib756/" },
    { icon: FaXTwitter, url: "https://x.com/IrfanRakib25" },
    { icon: Facebook, url: "https://www.facebook.com/rakib.hossain.irfan" },
  ];

  // Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Fixed the missing smoothEntry definition
  const smoothEntry = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-20 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* RIGHT IMAGE - Order 1 on mobile, 2 on desktop */}
        <div className="relative flex justify-center items-center order-1 lg:order-2">
          {/* 1. Animated Tech Orbit (Dashed) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 md:w-[460px] md:h-[460px] border border-dashed border-blue-500/20 rounded-[3.5rem]"
          />

          {/* 2. Deep Background Glow */}
          <div className="absolute w-64 h-64 rounded-full bg-blue-600/10 blur-[100px]" />

          {/* 3. Profile Container with Professional Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative group z-10"
          >
            {/* The Animated Gradient Border Layer */}
            <div className="absolute -inset-[2px] rounded-[3.1rem] bg-gradient-to-br from-blue-500 via-cyan-400/20 to-blue-600 opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

            {/* The Main Image Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-[3rem] overflow-hidden bg-[#0B0D11] p-[1px]">
              {/* Inner Mask to ensure the image follows the border radius */}
              <div className="w-full h-full rounded-[2.9rem] overflow-hidden border border-white/10 relative">
                <img
                  src={photo}
                  alt="Rakib Hossain Irfan"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Subtle Glass Overlay on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Floating Badge (Professional Detail) */}
            <div className="absolute -bottom-2 -right-2 bg-[#0B0D11] border border-blue-500/30 px-4 py-1.5 rounded-xl shadow-xl backdrop-blur-md hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-300">
                Developer
              </span>
            </div>
          </motion.div>
        </div>
        {/* LEFT CONTENT - Order 2 on mobile, 1 on desktop */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col space-y-6 z-10 order-2 lg:order-1 text-center lg:text-left"
        >
          <div className="space-y-4 lg:space-y-6">
            {/* Subheading / Intro Tag */}
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium tracking-wide"
            >
              Welcome to my portfolio
            </motion.span>

            <div className="space-y-2">
              {/* Name with subtle Gradient */}
              <motion.h1
                variants={fadeInUp}
                className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white"
              >
                Rakib Hossain Irfan
              </motion.h1>

              {/* Animated Text with a steady height to prevent layout shift */}
              <motion.div
                variants={smoothEntry}
                className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 min-h-[40px] flex items-center justify-center lg:justify-start gap-2"
              >
                <span className="hidden sm:inline text-blue-500/50">{">"}</span>
                <TypeAnimation
                  sequence={[
                    "Passionate Full-Stack Developer",
                    2000,
                    "MERN Stack Specialist",
                    2000,
                    "Building Digital Experiences",
                    2000,
                  ]}
                  repeat={Infinity}
                  cursor={true}
                  className="text-blue-400"
                />
              </motion.div>
            </div>
          </div>

          <motion.p
            variants={fadeInUp}
            className="text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0 text-base sm:text-lg"
          >
            I design and develop modern, performant web applications using the{" "}
            <span className="text-white font-medium">MERN Stack</span>.
            Dedicated to clean code and seamless user experiences.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center lg:items-start gap-8 pt-4"
          >
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 w-full">
              <motion.a
                href="/resume.pdf"
                download="Irfan_Rakib_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#4ADE80] text-[#0B0D11] font-bold py-3 px-2 md:px-4 rounded-2xl shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all flex-1 sm:flex-none text-center"
              >
                <span className="flex justify-center items-center gap-2">
                  <FaFileDownload /> Resume
                </span>
              </motion.a>

              <Link to="/contact" className="flex-1 sm:flex-none">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-2 py-3 md:px-4 border border-[#4ADE80] text-[#4ADE80] font-bold rounded-2xl hover:bg-[#4ADE80]/10 transition-all"
                >
                  Contact Me <FaArrowRight />
                </motion.button>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-widest text-gray-500 hidden sm:block">
                Connect With
              </span>
              <div className="h-px w-8 bg-gray-700 hidden sm:block"></div>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      y: -3,
                      backgroundColor: "rgba(74,222,128,0.1)",
                    }}
                    className="p-2.5 border border-white/10 rounded-full text-[#4ADE80] hover:text-white hover:border-[#4ADE80] transition-all"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
