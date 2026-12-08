import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Mail, Github, Linkedin, Dribbble } from "lucide-react";

const socials = [
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-5 h-5" />,
    link: "https://www.linkedin.com/in/amani-aissaoui/",
    hoverClass: "hover:border-blue-500/50 hover:bg-blue-500/10",
    text: "Connect professionally"
  },
  {
    name: "GitHub",
    icon: <Github className="w-5 h-5" />,
    link: "https://github.com/aissamani",
    hoverClass: "hover:border-purple-500/50 hover:bg-purple-500/10",
    text: "Explore my repositories"
  },
  {
    name: "Behance",
    icon: <Dribbble className="w-5 h-5" />,
    link: "https://www.behance.net/amaniaissaoui",
    hoverClass: "hover:border-pink-500/50 hover:bg-pink-500/10",
    text: "View UI/UX case studies"
  }
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "amaniaiss24@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 overflow-hidden bg-[#07080C] text-white border-t border-white/10"
    >
      {/* Ambient Gradient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[-15%] left-[-5%] w-[480px] h-[480px] bg-purple-600/15 rounded-full blur-[140px]" />
        <div className="absolute top-[10%] right-[-5%] w-[420px] h-[420px] bg-pink-600/15 rounded-full blur-[140px]" />
      </div>

      <div className="page-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono-code text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Opportunities
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight mb-5">
            Let’s build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">
              together.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Have a project, research collaboration, or internship opportunity in Data, Simulation, UI/UX, or Project Management? Reach out anytime.
          </p>
        </motion.div>

        {/* Interactive Email Copy Pill */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <button
            onClick={handleCopy}
            className="group relative inline-flex items-center gap-3.5 bg-white text-gray-950 px-7 py-4 rounded-full shadow-[0_0_35px_rgba(168,85,247,0.22)] hover:bg-purple-400 hover:text-white transition-all duration-300 active:scale-95"
          >
            <Mail className="w-5 h-5" />
            <span className="text-base sm:text-lg font-bold">{email}</span>

            <div className="relative w-5 h-5 ml-1">
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0 text-emerald-600 group-hover:text-white"
                  >
                    <Check className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0"
                  >
                    <Copy className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 18 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 text-xs font-mono-code font-bold text-emerald-400 bg-[#0E111A] px-3.5 py-1.5 rounded-full border border-emerald-500/30"
                >
                  Copied to clipboard!
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>

        {/* Social Cards */}
        <div className="grid md:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {socials.map((social, i) => (
            <motion.a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-[#0E111A] transition-all duration-300 ${social.hoverClass}`}
            >
              <div className="mb-3 p-3 rounded-full bg-white/5 border border-white/10 text-white group-hover:scale-110 transition-transform">
                {social.icon}
              </div>
              <h3 className="font-display font-bold text-white text-base">{social.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{social.text}</p>
            </motion.a>
          ))}
        </div>

        {/* Footer Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono-code">
          <p>&copy; {new Date().getFullYear()} AMANI AISSAOUI. ALL RIGHTS RESERVED.</p>
          <p className="mt-2 sm:mt-0 text-gray-400">DATA • SIMULATION • UI/UX • PROJECT MANAGEMENT</p>
        </div>
      </div>
    </section>
  );
}