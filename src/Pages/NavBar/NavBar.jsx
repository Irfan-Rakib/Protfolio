import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome,
  FaUser,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaFileDownload,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/about", label: "About", icon: FaUser },
  { to: "/projects", label: "Projects", icon: FaBriefcase },
  { to: "/education", label: "Education", icon: FaGraduationCap },
  { to: "/contact", label: "Contact", icon: FaEnvelope },
];

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    // 'sticky top-0' enables the stickiness
    // 'backdrop-blur-md' creates the frosted glass effect
    // 'z-50' ensures it stays above Hero images and content
    <header className="sticky top-0 z-50 w-full bg-[#0B0D11]/80 backdrop-blur-md border-b border-white/5">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <Link to="/">
          <h3 className="text-2xl font-bold tracking-tighter text-white">
            Irfan<span className="text-[#4ADE80]">Rakib</span>
          </h3>
        </Link>

        {/* Center: Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-[#4ADE80]/10 text-[#4ADE80] border border-[#4ADE80]/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <item.icon size={14} />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right: Resume Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <motion.a
            href="/resume.pdf"
            download="Irfan_Rakib_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 bg-[#4ADE80] text-[#0B0D11] font-bold py-2 px-5 rounded-full text-sm shadow-[0_0_15px_rgba(74,222,128,0.2)]"
          >
            <FaFileDownload />
            <span>Resume</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-[#4ADE80] transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden backdrop-blur-[2px] absolute left-0 right-0 top-full bg-[#0B0D11] border-b border-white/10 overflow-hidden"
            >
              <ul className="flex flex-col p-4 gap-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                          isActive
                            ? "bg-[#4ADE80] text-[#0B0D11] font-bold"
                            : "text-gray-400 hover:bg-white/5"
                        }`
                      }
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
                {/* Mobile-only Resume Button inside the menu */}
                <li className="sm:hidden pt-2">
                  <motion.a
                    href="/resume.pdf"
                    download="Irfan_Rakib_Resume.pdf"
                    className="flex items-center justify-center gap-2 bg-[#4ADE80] text-[#0B0D11] font-bold py-3 rounded-xl"
                  >
                    <FaFileDownload /> Resume
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default NavBar;
