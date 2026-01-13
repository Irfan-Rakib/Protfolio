import React from "react";
import { FaCode, FaHeart, FaGamepad, FaReact, FaNode } from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";
import { useInView } from "../../hooks/useInView";
import photo from "../../assets/Img-dev2.jpg";

const About = () => {
  const [headerRef, headerInView] = useInView();
  const [contentRef, contentInView] = useInView();
  const [imageRef, imageInView] = useInView();
  const [cardsRef, cardsInView] = useInView();
  const [hobbiesRef, hobbiesInView] = useInView();
  const [skillsRef, skillsInView] = useInView();

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, icon: FaReact, color: "text-blue-400" },
        {
          name: "Tailwind CSS",
          level: 90,
          icon: SiTailwindcss,
          color: "text-cyan-400",
        },
        { name: "JavaScript", level: 90, color: "text-yellow-400" },
        { name: "HTML/CSS", level: 95, color: "text-orange-400" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 88, icon: FaNode, color: "text-green-400" },
        { name: "Express.js", level: 85, color: "text-gray-400" },
        {
          name: "MongoDB",
          level: 87,
          icon: SiMongodb,
          color: "text-green-600",
        },
        { name: "REST APIs", level: 92, color: "text-purple-400" },
      ],
    },
  ];
  return (
    <div className="min-h-screen  py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-12 ${
            headerInView ? "animate-slide-in-down" : "opacity-0"
          }`}
        >
          <h1 className="text-4xl font-bold mb-2">About Me</h1>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-cyan-500 rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className={`flex justify-center ${
              imageInView ? "animate-zoom-in" : "opacity-0"
            }`}
            style={{ animationDelay: imageInView ? "0.2s" : "0s" }}
          >
            {/* Size increased from w-80 to w-96 and added lg:w-[450px] for desktop */}
            <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-blue-500/30 transition-all duration-300 hover:shadow-blue-500/20 hover:border-blue-400/60 dark:hover:border-cyan-400/60">
              <img
                src={photo}
                alt="Profile"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className={`${contentInView ? "animate-slide-in-up" : "opacity-0"}`}
            style={{ animationDelay: contentInView ? "0.3s" : "0s" }}
          >
            <h2 className="text-3xl font-bold mb-6 animate-slide-in-down">
              Full Stack Developer
            </h2>

            <p
              className="text-lg text-gray-600 dark:text-gray-400 mb-4 animate-slide-in-up"
              style={{ animationDelay: "0.35s" }}
            >
              Hello! I'm a passionate full-stack developer with a love for
              creating beautiful, functional web applications. My journey in
              programming started with a curiosity about how things work, and it
              has evolved into a professional career spanning 3+ years.
            </p>

            <p
              className="text-lg text-gray-600 dark:text-gray-400 mb-4 animate-slide-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              I specialize in building responsive web applications using modern
              technologies like React, Node.js, MongoDB, Express.js, Firebase
              and Tailwind CSS. I enjoy the entire development process, from
              concept and design to implementation and deployment. What drives
              me is the opportunity to solve complex problems and deliver value
              to users.
            </p>

            <p
              className="text-lg text-gray-600 dark:text-gray-400 mb-8 animate-slide-in-up"
              style={{ animationDelay: "0.45s" }}
            >
              When I'm not coding, you can find me playing badminton, exploring
              new technologies, reading tech blogs, or contributing to
              open-source projects. I believe in continuous learning and staying
              updated with the latest industry trends.
            </p>

            {/* Personality Highlights */}
            <div
              ref={cardsRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div
                className={`p-6 bg-base-200 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer ${
                  cardsInView ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: cardsInView ? "0.4s" : "0s" }}
              >
                <FaCode className="text-3xl text-blue-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Problem Solver</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Love tackling complex challenges
                </p>
              </div>
              <div
                className={`p-6 bg-base-200 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer ${
                  cardsInView ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: cardsInView ? "0.5s" : "0s" }}
              >
                <FaHeart className="text-3xl text-red-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Detail Oriented</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Passionate about clean code
                </p>
              </div>
              <div
                className={`p-6 bg-base-200 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer ${
                  cardsInView ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: cardsInView ? "0.6s" : "0s" }}
              >
                <FaGamepad className="text-3xl text-purple-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Lifelong Learner</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Always exploring new tech
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <SkillsSection
          skillCategories={skillCategories}
          skillsRef={skillsRef}
          skillsInView={skillsInView}
        />

        {/* Hobbies Section */}
        <div
          ref={hobbiesRef}
          className={`mt-16 p-8 bg-base-200 rounded-2xl ${
            hobbiesInView ? "animate-slide-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: hobbiesInView ? "0.4s" : "0s" }}
        >
          <h3
            className={`text-2xl font-bold mb-6 ${
              hobbiesInView ? "animate-slide-in-down" : "opacity-0"
            }`}
            style={{ animationDelay: hobbiesInView ? "0.5s" : "0s" }}
          >
            Hobbies & Interests
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Traveling Card */}
            <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:border-emerald-500/50 hover:-translate-y-1 cursor-pointer group">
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
            <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:border-blue-500/50 hover:-translate-y-1 cursor-pointer group">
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
            <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:border-cyan-500/50 hover:-translate-y-1 cursor-pointer group">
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
        </div>
      </div>
    </div>
  );
};

const SkillsSection = ({ skillCategories, skillsRef, skillsInView }) => {
  return (
    <div ref={skillsRef} className="mt-16 pt-16 border-t border-gray-300">
      <h2
        className={`text-3xl font-bold mb-12 text-center ${
          skillsInView ? "animate-slide-in-down" : "opacity-0"
        }`}
      >
        Professional Skills
      </h2>

      <div className="space-y-12">
        {skillCategories.map((category, idx) => (
          <div key={idx}>
            <h3
              className={`text-2xl font-semibold mb-6 text-blue-600 dark:text-blue-400 ${
                skillsInView ? "animate-slide-in-down" : "opacity-0"
              }`}
              style={{ animationDelay: skillsInView ? `${idx * 0.1}s` : "0s" }}
            >
              {category.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.skills.map((skill, sidx) => (
                <div
                  key={sidx}
                  className={`p-4 bg-base-200 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-2 ${
                    skillsInView ? "animate-scale-in" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: skillsInView
                      ? `${(idx * 4 + sidx) * 0.08}s`
                      : "0s",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {skill.icon && (
                      <skill.icon className={`text-2xl ${skill.color}`} />
                    )}
                    <div className="flex-1">
                      <h4 className="font-semibold">{skill.name}</h4>
                      <div className="text-xs text-blue-500 font-bold">
                        {skill.level}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-base-300 rounded-full h-2">
                    <div
                      className="bg-linear-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: skillsInView ? `${skill.level}%` : "0%",
                        transitionDelay: skillsInView
                          ? `${(idx * 4 + sidx) * 0.08}s`
                          : "0s",
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
