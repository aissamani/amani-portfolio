import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "My Projects", href: "#projects" },
  { label: "UI/UX Projects", href: "#designs" },
  { label: "Certifications", href: "#certificates" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#07080C]/85 backdrop-blur-xl border-b border-white/10 text-white">
      {/* Live Scroll Telemetry Line */}
      <div
        className="h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 transition-all duration-150"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow-lg">
            AA
          </div>
          <span className="font-display font-bold text-lg tracking-tight">Amani Aissaoui</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors relative py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <span className="font-mono-code text-[11px] text-gray-400">
            {String(scrollPct).padStart(2, "0")}%
          </span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-gray-950 text-xs font-bold hover:bg-purple-400 hover:text-white transition-colors"
          >
            Resume <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-xl bg-white/10 text-white"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0D0F18] border-b border-white/10 px-6 py-5 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-semibold text-gray-200 hover:text-purple-400"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}