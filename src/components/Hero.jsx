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

/* Real-Time 3D Interactive Polyhedron & Orbital Field */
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

    // Golden ratio icosahedron vertices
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

    // Orbital telemetry particles
    const particles = Array.from({ length: 55 }, (_, i) => ({
      angle: (i / 55) * Math.PI * 2,
      radius: 170 + (i % 5) * 34,
      yOffset: ((i % 7) - 3) * 28,
      speed: 0.002 + (i % 4) * 0.001,
      size: 1.5 + (i % 3)
    }));

    let rotX = 0.4;
    let rotY = 0.6;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const project = ([x, y, z], scale, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 520;
      const perspective = fov / (fov + z2 * 70);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective,
        z: z2
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.004 + (targetMouseX - rotY) * 0.02;
      rotX += 0.002 + (targetMouseY - rotX) * 0.02;

      const cx = width > 900 ? width * 0.72 : width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.19;

      const projected = rawVertices.map((v) => project(v, scale, cx, cy));

      // Draw 3D wireframe edges
      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, "rgba(168, 85, 247, 0.38)");
        grad.addColorStop(1, "rgba(236, 72, 153, 0.35)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw vertices as glowing nodes
      projected.forEach((p) => {
        ctx.fillStyle = "rgba(192, 132, 252, 0.85)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw orbital particles
      particles.forEach((pt) => {
        pt.angle += pt.speed;
        const px = cx + Math.cos(pt.angle + rotY) * pt.radius;
        const py = cy + pt.yOffset + Math.sin(pt.angle + rotX) * 45;
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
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
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#07080C] text-white border-b border-white/10">
      {/* Noise + Radial Spotlight */}
      <div className="absolute inset-0 noise-overlay pointer-events-none z-10" />
      <div className="absolute -top-40 -left-20 w-[620px] h-[620px] bg-purple-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[520px] h-[520px] bg-pink-600/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Interactive 3D Polyhedron Canvas */}
      <Spatial3DCanvas />

      {/* Main Content */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12 my-auto grid lg:grid-cols-12 gap-12 items-center relative z-20">
        {/* LEFT COLUMN: Personal Editorial Intro */}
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
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-purple-300 font-mono-code text-xs tracking-wider uppercase mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            CS Engineering Student • Portfolio 2026
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.03] tracking-tight mb-6"
          >
            Amani{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">
              Aissaoui.
            </span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
            className="text-base sm:text-xl text-gray-300 leading-relaxed max-w-xl mb-8 font-normal"
          >
            I’m a <span className="text-white font-semibold">Computer Science Engineering student</span> exploring the intersection of{" "}
            <span className="text-cyan-300 font-semibold">Data</span>,{" "}
            <span className="text-purple-300 font-semibold">Simulation</span>,{" "}
            <span className="text-pink-300 font-semibold">UI/UX Design</span>, and{" "}
            <span className="text-amber-300 font-semibold">Project Management</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a
              href="#projects"
              className="px-7 py-4 rounded-full bg-white text-gray-950 text-sm font-bold hover:bg-purple-400 hover:text-white transition-all shadow-[0_0_30px_rgba(168,85,247,0.35)] flex items-center gap-2"
            >
              Explore My Projects <ArrowDownRight size={18} />
            </a>

            <a
              href="#designs"
              className="px-7 py-4 rounded-full bg-white/[0.07] backdrop-blur-md text-white border border-white/20 text-sm font-semibold hover:bg-white/15 transition-all"
            >
              My UI/UX Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-4 rounded-full text-gray-300 hover:text-white text-sm font-semibold flex items-center gap-2 transition"
            >
              <Download size={16} /> Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="flex items-center gap-3"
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
                  className="p-3 rounded-full bg-white/[0.05] border border-white/10 text-gray-300 hover:bg-white hover:text-gray-950 transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Floating Glass Monolith Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="group relative w-full max-w-[350px] rounded-[32px] p-3 bg-white/[0.06] backdrop-blur-2xl border border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
            {/* Glass Sheen Sweep */}
            <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none z-20">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>

            <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-gray-900">
              <img
                src={meImg}
                alt="Amani Aissaoui"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="font-mono-code text-[10px] text-purple-300 uppercase tracking-widest">
                    36.45° N, 4.53° E • ALGERIA
                  </span>
                  <div className="font-display text-lg font-bold text-white">Amani Aissaoui</div>
                </div>
                <span className="p-2 rounded-full bg-white/15 backdrop-blur-md text-amber-300">
                  <Sparkles size={16} />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Infinite Kinetic Marquee Ticker */}
      <div className="relative z-20 w-full border-t border-white/10 bg-white/[0.02] backdrop-blur-md py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-gray-400">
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