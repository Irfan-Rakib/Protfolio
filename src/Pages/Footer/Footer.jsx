import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeart, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Facebook, Github, Linkedin } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  viewport: { once: true },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true },
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: Github, url: "https://github.com/Irfan-Rakib" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/rakib756/" },
    { icon: FaXTwitter, url: "https://x.com/IrfanRakib25" },
    { icon: Facebook, url: "https://www.facebook.com/rakib.hossain.irfan" },
    { icon: FaEnvelope, url: "mailto:irfanrakib756@gmail.com" },
  ];

  return (
    <footer className="bg-white/2 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-[#4ADE80]/20 to-transparent" />

      <div className="container mx-auto px-6">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left items-center md:items-start"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
        >
          {/* Brand Column */}
          <motion.div variants={fadeUp} className="space-y-4">
            <Link to="/">
              <h3 className="text-2xl font-bold tracking-tighter text-white">
                Irfan<span className="text-[#4ADE80]">Rakib</span>
              </h3>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              A full-stack developer dedicated to building high-performance,
              visually stunning web experiences.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={fadeUp}>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Navigation
            </h4>
            <ul className="space-y-4">
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-gray-500 hover:text-[#4ADE80] transition-colors duration-300 text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Services
            </h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-white transition-colors cursor-default">
                Full-Stack Development
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                UI/UX Design Systems
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                API Integration
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                Technical Consulting
              </li>
            </ul>
          </motion.div>

          {/* Social Connect */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center md:items-start"
          >
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Connect
            </h4>
            <div className="flex gap-4 justify-center md:justify-start">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -5,
                    backgroundColor: "rgba(74, 222, 128, 0.1)",
                  }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-[#4ADE80] border border-white/5 transition-colors duration-300"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider Bar */}
        <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Bar */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6 "
          variants={fadeUp}
          initial="initial"
          whileInView="whileInView"
        >
          {/* Copyright Section */}
          <div className="order-2 md:order-1">
            <p className="text-gray-400 text-xs font-medium text-center md:text-left tracking-wide">
              © {currentYear} <span className="hidden sm:inline">|</span>
              <span className="mt-1 block sm:inline sm:mt-0">
                {" "}
                Designed & Developed by{" "}
                <a
                  href="https://protfolio-web-dev.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:link transition-colors duration-300 font-semibold"
                >
                  Irfan<span className="text-[#4ADE80]">Rakib</span>
                </a>
              </span>
            </p>
          </div>

          {/* Legal Links Section */}
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-500 justify-center md:justify-end order-1 md:order-2">
            <a
              href="/privacy"
              className="hover:text-[#4ADE80] transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-[#4ADE80] transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
