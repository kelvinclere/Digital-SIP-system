"use client";

import { useState, useEffect } from "react";

const navItems = [
  { href: "#hero", label: "Overview" },
  { href: "#purpose", label: "Purpose" },
  { href: "#roles", label: "Roles" },
  { href: "#workflow", label: "Workflow" },
  { href: "#status", label: "Status" },
  { href: "#demo", label: "Demo" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#controls", label: "Controls" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-blue-900/95 backdrop-blur-md shadow-xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="text-white font-bold text-sm tracking-wide">
          <span className="text-yellow-400">Digital</span> SIP System
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-blue-900/98 backdrop-blur-md border-t border-white/10 px-6 py-4 grid grid-cols-2 gap-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-all text-center"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
