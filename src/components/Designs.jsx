import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";

import Thumbnail from "../assets/Thumbnail.png";
import Frame from "../assets/Frame.jpg";
import Dri from "../assets/Dri.png";

const designs = [
  {
    number: "01",
    title: "UNI GUIDE",
    category: "Mobile App Experience",
    description:
      "Student campus companion mobile application streamlining course navigation, academic timetables, and campus resource discovery.",
    tags: ["Mobile UI", "User Flows", "Figma"],
    image: Thumbnail,
    link: "https://www.behance.net/gallery/239023995/UNI-GUIDE"
  },
  {
    number: "02",
    title: "A9DILI — APP",
    category: "On-Demand Service Platform",
    description:
      "Peer-to-peer local task and errand marketplace engineered for rapid mobile booking, real-time tracking, and frictionless trust.",
    tags: ["Service Design", "Prototyping", "Design System"],
    image: Frame,
    link: "https://www.behance.net/gallery/239023535/A9DILI-APP"
  },
  {
    number: "03",
    title: "DZ Estate",
    category: "Real Estate Marketplace",
    description:
      "Commission-free property discovery platform combining map-first spatial filtering with clean architectural listings.",
    tags: ["Web & Mobile", "Map UX", "Visual Identity"],
    image: Dri,
    link: "https://www.behance.net/gallery/238991043/DZ-estate-Commission-Free-Property-Marketplace"
  }
];

export default function Designs() {
  const [fullscreenImage, setFullscreenImage] = useState(null);

  return (
    <section
      id="designs"
      className="relative w-full py-28 px-6 md:px-12 bg-[#07080C] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-pink-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-pink-400">
              Visual Craft & Product Interfaces
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight text-white">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">UI/UX Projects</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
              Mobile and web interface explorations—see <strong className="text-white">Edu+</strong> in My Projects above for my flagship full-video LMS case study.
            </p>
          </div>

          <a
            href="https://www.behance.net/amaniaissaoui"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/15 text-white text-sm font-bold hover:bg-pink-500 hover:border-pink-500 transition-colors"
          >
            Full Behance Portfolio <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Clean 3-Column Dark Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {designs.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group bg-[#0E111A] rounded-3xl border border-white/10 hover:border-pink-500/40 overflow-hidden shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Full Unobstructed Image Frame */}
              <div className="relative aspect-[16/11] w-full bg-gray-900 overflow-hidden border-b border-white/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <button
                  onClick={() => setFullscreenImage(item)}
                  aria-label={`Expand ${item.title}`}
                  className="absolute top-3.5 right-3.5 p-2.5 rounded-full bg-gray-950/80 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              {/* Clean Text Body Below Image */}
              <div className="p-6 flex-grow flex flex-col justify-between gap-5">
                <div>
                  <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-pink-400">
                    {item.number} • {item.category}
                  </span>

                  <h3 className="font-display text-xl font-extrabold text-white mt-2 group-hover:text-pink-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-gray-300 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title} on Behance`}
                    className="w-9 h-9 shrink-0 rounded-full bg-white text-gray-950 flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-colors"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0E111A] border border-white/15 rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl text-white"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div>
                  <span className="font-mono-code text-xs font-bold uppercase text-pink-400">
                    {fullscreenImage.category}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white">{fullscreenImage.title}</h4>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={fullscreenImage.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-pink-600 text-white text-xs font-bold hover:bg-pink-500 transition flex items-center gap-1.5"
                  >
                    Open Behance <ArrowUpRight size={14} />
                  </a>
                  <button
                    onClick={() => setFullscreenImage(null)}
                    className="p-2 rounded-full hover:bg-white/10 text-gray-300"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="bg-[#07080C] p-4 flex justify-center max-h-[80vh] overflow-auto">
                <img
                  src={fullscreenImage.image}
                  alt={fullscreenImage.title}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}