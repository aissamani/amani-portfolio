import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Award, Eye, X, ShieldCheck } from "lucide-react";

import agileImg from "../assets/agile.png";
import baImg from "../assets/ba.png";
import sec77Img from "../assets/77.png";
import cert1Img from "../assets/cert1.png";
import cert2Img from "../assets/cert2.png";

const certificatesData = [
  {
    title: "Foundations of Project Management (Agile)",
    issuer: "Google • Coursera",
    date: "2026",
    description:
      "Agile and Scrum frameworks, sprint planning, backlog prioritization, stakeholder alignment, and project lifecycle execution.",
    image: agileImg,
    link: "https://www.coursera.org/account/accomplishments/verify/470F9S68F4N3",
    badge: "Agile & Scrum"
  },
  {
    title: "Business Analysis & Process Management",
    issuer: "IBM • Coursera Project Network",
    date: "2026",
    description:
      "End-to-end business process mapping, requirements elicitation, KPI definition, and operational workflow optimization.",
    image: baImg,
    link: "https://www.coursera.org/account/accomplishments/verify/06M39L6K1Z12",
    badge: "Business Analysis"
  },
  {
    title: "AI & Data Security — National Initiative 7.77",
    issuer: "Algerian Ministry of Knowledge Economy & Startups",
    date: "2026",
    description:
      "National certification covering data governance, cybersecurity fundamentals, privacy protection, and responsible AI deployment.",
    image: sec77Img,
    link: null,
    badge: "National Certification"
  },
  {
    title: "Artificial Intelligence & Machine Learning Track",
    issuer: "4th Year CS Engineering • Specialization",
    date: "2025",
    description:
      "Supervised and unsupervised learning, model evaluation, neural architectures, and applied predictive modeling.",
    image: cert1Img,
    link: null,
    badge: "AI & ML"
  },
  {
    title: "Data Engineering & Analytical Systems",
    issuer: "4th Year CS Engineering • Specialization",
    date: "2025",
    description:
      "Relational & dimensional data warehousing, ETL pipelines, statistical inference, and decision-support analytics.",
    image: cert2Img,
    link: null,
    badge: "Data Engineering"
  }
];

const CertificateCard = ({ cert, index, onPreview }) => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="holo-card group relative flex flex-col bg-[#0E111A] rounded-3xl border border-white/10 hover:border-purple-400/40 overflow-hidden shadow-xl transition-all duration-300"
    >
      {/* Glass Shine Sweep */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20 pointer-events-none" />

      {/* Certificate Image */}
      <div
        onClick={() => onPreview(cert)}
        className="relative h-52 w-full bg-gray-900 overflow-hidden cursor-pointer border-b border-white/10"
      >
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E111A] via-transparent to-transparent opacity-70" />

        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-gray-950/80 backdrop-blur-md border border-white/15 text-purple-300 font-mono-code text-[10px] font-bold uppercase tracking-wider">
          {cert.badge}
        </span>

        <button
          type="button"
          aria-label={`Inspect ${cert.title}`}
          className="absolute top-3.5 right-3.5 p-2 rounded-full bg-gray-950/80 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Eye size={14} />
        </button>
      </div>

      {/* Card Details */}
      <div className="p-6 flex-grow flex flex-col justify-between gap-5 relative z-10">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span className="font-semibold text-purple-400 flex items-center gap-1.5">
              <ShieldCheck size={14} /> {cert.issuer}
            </span>
            <span className="font-mono-code text-[11px]">{cert.date}</span>
          </div>

          <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-purple-300 transition-colors">
            {cert.title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
            {cert.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            onClick={() => onPreview(cert)}
            className="text-xs font-bold text-gray-300 hover:text-white inline-flex items-center gap-1.5 transition"
          >
            <Eye size={14} /> Inspect Credential
          </button>

          {cert.link ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 hover:bg-purple-500 hover:text-white text-xs font-bold transition"
            >
              Verify <ExternalLink size={12} />
            </a>
          ) : (
            <span className="font-mono-code text-[11px] text-emerald-400 flex items-center gap-1">
              <Award size={13} /> Verified
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      className="relative w-full py-28 px-6 md:px-12 bg-[#07080C] text-white border-t border-white/10 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-purple-400">
              Verified Credentials & Training
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight text-white">
              Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Certifications</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm sm:text-base max-w-md">
            Industry credentials across Agile Project Management, Business Analysis, AI, Data Engineering, and Security.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificatesData.map((cert, index) => (
            <CertificateCard
              key={index}
              cert={cert}
              index={index}
              onPreview={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0E111A] border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl text-white"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div>
                  <span className="font-mono-code text-xs font-bold text-purple-400 uppercase">
                    {selectedCert.issuer}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white">{selectedCert.title}</h4>
                </div>
                <div className="flex items-center gap-3">
                  {selectedCert.link && (
                    <a
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition flex items-center gap-1.5"
                    >
                      Verify Official Link <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-full hover:bg-white/10 text-gray-300"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="bg-[#07080C] p-6 flex justify-center max-h-[80vh] overflow-auto">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}