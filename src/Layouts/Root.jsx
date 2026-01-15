import React from "react";

import { Outlet } from "react-router";

import NavBar from "../Pages/NavBar/NavBar";

import Footer from "../Pages/Footer/Footer";
import ScrollToTop from "../Components/ScrollToTop";

const Root = () => {
  return (
    <div className="min-h-screen relative bg-[#0B0D11] text-white selection:bg-[#4ADE80] selection:text-black">
      <ScrollToTop />
      {/* PROFESSIONAL BACKGROUND LAYER */}

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* 1. Subtle Radial Gradient Glows */}

        <div
          className="
    absolute top-[-10%] left-[-10%]
    w-[50%] h-[50%]
    rounded-full
    bg-[#4ADE80]/5
    blur-[80px]
    md:blur-[120px]
  "
        />

        <div
          className="
    absolute bottom-[-10%] right-[-10%]
    w-[40%] h-[40%]
    rounded-full
    bg-blue-500/5
    blur-[60px]
    md:blur-[120px]
  "
        />

        {/* 2. Modern Grid Pattern */}

        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(#4ADE80 0.5px, transparent 0.5px)`,

            backgroundSize: "30px 30px",
          }}
        />

        {/* 3. Decorative Abstract Tech Elements */}

        {/* Terminal SVG (Improved for Dark Mode) */}

        <svg
          className="absolute left-10 top-24 opacity-20 hidden md:block animate-pulse"
          width="360"
          height="220"
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="360"
            height="220"
            rx="14"
            fill="#4ADE80"
            fillOpacity="0.03"
            stroke="#4ADE80"
            strokeOpacity="0.1"
          />

          <rect
            width="360"
            height="36"
            rx="14"
            fill="#4ADE80"
            fillOpacity="0.05"
          />

          <g fill="#4ADE80" fillOpacity="0.2">
            <rect x="20" y="60" width="200" height="6" rx="3" />

            <rect x="20" y="80" width="150" height="6" rx="3" />

            <rect x="20" y="100" width="250" height="6" rx="3" />
          </g>
        </svg>

        {/* Large Decorative Circle */}

        <svg
          className="absolute -right-40 -bottom-20 opacity-10"
          width="600"
          height="600"
          viewBox="0 0 700 700"
          fill="none"
        >
          <circle
            cx="350"
            cy="350"
            r="300"
            stroke="#4ADE80"
            strokeWidth="1"
            strokeDasharray="10 10"
          />
        </svg>

        {/* Floating Bracket Pattern */}

        <div className="absolute top-1/4 right-20 opacity-10 hidden lg:block">
          <span className="text-8xl font-mono text-[#4ADE80]">&lt;/&gt;</span>
        </div>
      </div>

      {/* CONTENT LAYER */}

      <div className="relative z-10 flex flex-col min-h-screen">
        <NavBar />

        {/* Added a slight blur backdrop to the main container 

          to give a "Glass" feel over the background grid 

        */}

        <main className="grow container mx-auto px-4 py-10">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Root;
