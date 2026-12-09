import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowDownRight,
  Download,
  Sparkles
} from "lucide-react";

import meImg from "../assets/placeholder-profile.jpg";

function Spatial3DCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const t = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
    ];

    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
      [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
      [0, 1], [1, 8], [5, 9], [11, 4], [10, 2]
    ];

    const particles = Array.from({ length: 45 }, (_, i) => ({
      angle: (i / 45) * Math.PI * 2,
      radius: 150 + (i % 5) * 30,
      yOffset: ((i % 7) - 3) * 24,
      speed: 0.002 + (i % 4) * 0.001,
      size: 1.4 + (i % 2)
    }));

    let rotX = 0.4;
    let rotY = 0.6;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const project = ([x, y, z], scale, cx, cy) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 520;
      const perspective = fov / (fov + z2 * 70);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.0035 + (targetMouseX - rotY) * 0.02;
      rotX += 0.002 + (targetMouseY - rotX) * 0.02;

      const cx = width > 900 ? width * 0.72 : width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.17;

      const projected = rawVertices.map((v) => project(v, scale, cx, cy));

      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, "rgba(168, 85, 247, 0.32)");
        grad.addColorStop(1, "rgba(236, 72, 153, 0.30)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      projected.forEach((p) => {
        ctx.fillStyle = "rgba(192, 132, 252, 0.75)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach((pt) => {
        pt.angle += pt.speed;
        const px = cx + Math.cos(pt.angle + rotY) * pt.radius;
        const py = cy + pt.yOffset + Math.sin(pt.angle + rotX) * 40;
        ctx.fillStyle = "rgba(56, 189, 248, 0.4)";
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function Hero() {
  const tickerItems = [
    "DATA ENGINEERING & BI",
    "STOCHASTIC 3D SIMULATION",
    "UI/UX PRODUCT DESIGN",
    "AGILE PROJECT MANAGEMENT",
    "OPERATIONS RESEARCH",
    "DESIGN SYSTEMS"
  ];

  return (
    <section className="relative w-full min-h-[86vh] flex flex-col justify-between overflow-hidden bg-[#07080C] text-white border-b border-white/10">
      <div className="absolute inset-0 noise-overlay pointer-events-none z-10" />
      <div className="absolute -top-36 -left-20 w-[480px] h-[480px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[420px] h-[420px] bg-pink-600/12 rounded-full blur-[120px] pointer-events-none" />

      <Spatial3DCanvas />

      {/* Centered Container with Harmonious Side Margins */}
      <div className="page-container pt-14 pb-12 my-auto grid lg:grid-cols-12 gap-10 items-center relative z-20">
        {/* LEFT COLUMN */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="lg:col-span-7 text-left"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-purple-300 font-mono-code text-[11px] tracking-wider uppercase mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            CS Engineering Student • UI/UX Designer 
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-tight mb-5"
          >
            
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-amber-300">Amani</span>
  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">
    Aissaoui
  </span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="text-base sm:text-[17px] text-gray-300 leading-relaxed max-w-lg mb-7"
          >
            I’m a <span className="text-white font-semibold">Computer Science Engineering student</span> interested in{" "}
            <span className="text-cyan-300 font-medium">Data</span>,{" "}
            <span className="text-purple-300 font-medium">Simulation</span>,{" "}
            <span className="text-pink-300 font-medium">UI/UX Design</span>, and{" "}
            <span className="text-amber-300 font-medium">Project Management</span>.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-white text-gray-950 text-sm font-bold hover:bg-purple-400 hover:text-white transition-all shadow-lg flex items-center gap-2"
            >
              Explore My Projects <ArrowDownRight size={16} />
            </a>

            <a
              href="#designs"
              className="px-6 py-3 rounded-full bg-white/[0.07] backdrop-blur-md text-white border border-white/15 text-sm font-semibold hover:bg-white/15 transition-all"
            >
              My UI/UX Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-full text-gray-300 hover:text-white text-sm font-semibold flex items-center gap-1.5 transition"
            >
              <Download size={15} /> Resume
            </a>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="flex items-center gap-2.5"
          >
            {[
              { icon: Github, href: "https://github.com/aissamani", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/amani-aissaoui/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:amaniaiss24@gmail.com", label: "Email" }
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <a
                  key={idx}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="p-2.5 rounded-full bg-white/[0.05] border border-white/10 text-gray-300 hover:bg-white hover:text-gray-950 transition-all"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Proportional Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="group relative w-full max-w-[300px] rounded-[28px] p-2.5 bg-white/[0.06] backdrop-blur-2xl border border-white/15 shadow-2xl">
            <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-gray-900">
              <img
                src={meImg}
                alt="Amani Aissaoui"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-transparent to-transparent" />

              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                <div>
                  <span className="font-mono-code text-[10px] text-purple-300 uppercase tracking-widest">
                    ALGERIA • CS ENG
                  </span>
                  <div className="font-display text-base font-bold text-white">Amani Aissaoui</div>
                </div>
                <span className="p-1.5 rounded-full bg-white/15 backdrop-blur-md text-amber-300">
                  <Sparkles size={14} />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee Ticker */}
      <div className="relative z-20 w-full border-t border-white/10 bg-white/[0.02] backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-mono-code text-[11px] font-medium tracking-[0.18em] text-gray-400">
                {item}
              </span>
              <span className="text-purple-500 text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}