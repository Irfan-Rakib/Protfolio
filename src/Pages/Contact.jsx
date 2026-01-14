import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import { Facebook, Github, Linkedin } from "lucide-react";
import { FaEnvelope, FaWhatsapp, FaChevronDown } from "react-icons/fa";

const FAQ_DATA = [
  {
    q: "What is your typical project turnaround?",
    a: "Most projects are completed within 4-8 weeks, depending on complexity and features.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes, I provide 3 months of free maintenance and ongoing support packages.",
  },
  {
    q: "Can you work with existing codebases?",
    a: "Absolutely. I can jump into existing React/Node projects to refactor, debug, or add features.",
  },
];

// Slow & Smooth Variants
const slowFadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.2 } },
};

const Contact = () => {
  const socialLinks = [
    { icon: Github, url: "https://github.com/Irfan-Rakib" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/rakib756/" },
    { icon: FaXTwitter, url: "https://x.com/IrfanRakib25" },
    { icon: Facebook, url: "https://www.facebook.com/rakib.hossain.irfan" },
  ];
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(() => {
        setIsSending(false);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        e.target.reset();
      })
      .catch(() => setIsSending(false));
  };

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      className="py-16 px-4 max-w-7xl mx-auto"
    >
      {/* --- HEADER --- */}
      <motion.div
        variants={slowFadeUp}
        className="mb-16 text-center lg:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
          Get In <span className="text-[#4ADE80]">Touch</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl leading-relaxed">
          Have a project in mind? Let's build something extraordinary together.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* --- LEFT: INFO --- */}
        <motion.div
          variants={staggerContainer}
          className="space-y-8 order-2 lg:order-1"
        >
          <div className="space-y-4">
            {[
              {
                icon: FaEnvelope,
                label: "Email",
                val: "irfanrakib756@gmail.com",
                href: "mailto:irfanrakib756@gmail.com",
              },
              {
                icon: FaWhatsapp,
                label: "WhatsApp",
                val: "+880 1516523156",
                href: "https://wa.me/8801516523156",
              },
            ].map((item, i) => (
              <motion.a
                variants={slowFadeUp}
                whileHover={{ y: -5, transition: { duration: 0.4 } }}
                key={i}
                href={item.href}
                className="flex items-center gap-6 p-6 rounded-2xl bg-white/2 backdrop-blur-md border border-white/10 hover:border-[#4ADE80]/40 transition-colors group"
              >
                <item.icon className="text-3xl text-[#4ADE80]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">
                    {item.label}
                  </p>
                  <p className="text-md font-medium group-hover:text-white transition-colors">
                    {item.val}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            variants={slowFadeUp}
            className="flex gap-4 justify-center lg:justify-start"
          >
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href={social.url}
                target="_blank"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-full text-[#4ADE80] hover:bg-[#4ADE80] hover:text-[#0B0D11] transition-all duration-500"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* --- RIGHT: FORM --- */}
        <motion.div
          variants={slowFadeUp}
          className="lg:col-span-2 order-1 lg:order-2"
        >
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="p-8 md:p-10 rounded-4xl bg-white/2 backdrop-blur-sm border border-white/10 relative overflow-hidden"
          >
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 bg-[#0B0D11]/95 backdrop-blur-md flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      damping: 12,
                      stiffness: 100,
                      delay: 0.2,
                    }}
                    className="text-[#4ADE80] text-7xl mb-6"
                  >
                    ✓
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-2">Message Sent</h3>
                  <p className="text-gray-400">
                    I'll get back to you shortly, Irfan.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <input
                name="name"
                type="text"
                placeholder="Name"
                required
                className="w-full bg-white/2 border-b border-white/10 p-4 focus:outline-none focus:border-[#4ADE80] transition-all duration-700"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                className="w-full bg-white/2 border-b border-white/10 p-4 focus:outline-none focus:border-[#4ADE80] transition-all duration-700"
              />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              required
              className="w-full bg-white/2 border-b border-white/10 p-4 min-h-37.5 focus:outline-none focus:border-[#4ADE80] transition-all duration-700 mb-8 resize-none"
            />

            <motion.button
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
              disabled={isSending}
              className={`
    w-full py-4 rounded-2xl uppercase tracking-[0.2em] font-bold text-sm transition-all duration-300
    flex items-center justify-center gap-3
    ${
      isSending
        ? "bg-gray-800 text-gray-500 cursor-not-allowed"
        : "bg-[#4ADE80] text-[#0B0D11] hover:shadow-[0_0_25px_rgba(74,222,128,0.3)] hover:bg-[#5bef93]"
    }
  `}
            >
              {isSending ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#0B0D11]/20 border-t-[#0B0D11] rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* --- FAQ --- */}
      <motion.div variants={slowFadeUp} className="mt-32">
        <h2 className="text-4xl font-bold mb-12 text-center">FAQ</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQ_DATA.map((faq, i) => (
            <motion.div
              key={i}
              variants={slowFadeUp}
              className="border border-white/10 rounded-2xl overflow-hidden bg-white/1"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full p-6 flex justify-between items-center text-left"
              >
                <span className="text-lg font-medium">{faq.q}</span>
                <FaChevronDown
                  className={`transition-transform duration-700 ${
                    activeFaq === i ? "rotate-180 text-[#4ADE80]" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {activeFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-white/5"
                  >
                    <p className="p-6 text-gray-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Contact;
