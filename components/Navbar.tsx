"use client";

import { useState } from "react";

interface NavbarProps {
  whatsappLink: string;
  phoneLink: string;
}

const navLinks = [
  { href: "#services", label: "الخدمات الأربع" },
  { href: "#process", label: "الضمان وآلية العمل" },
  { href: "#reviews", label: "تقييمات العملاء" },
  { href: "#location", label: "الموقع والتواصل" },
];

export default function Navbar({ whatsappLink, phoneLink }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#07090e]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="كارستايل الصفحة الرئيسية"
        >
          <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400/20 via-slate-900 to-blue-500/20 border border-amber-400/30 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:border-amber-400/60 transition-colors">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-amber-400"
              aria-hidden="true"
            >
              <path
                d="M3 15.5L5.2 9.8C5.6 8.7 6.7 8 7.9 8H16.1C17.3 8 18.4 8.7 18.8 9.8L21 15.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M2.5 15.5H21.5V18C21.5 18.8 20.8 19.5 20 19.5H18.5C17.7 19.5 17 18.8 17 18V17.5H7V18C7 18.8 6.3 19.5 5.5 19.5H4C3.2 19.5 2.5 18.8 2.5 18V15.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M7 13H9.5M14.5 13H17"
                stroke="#60a5fa"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M9 5.2C10.8 4.4 13.2 4.4 15 5.2"
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.8"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg sm:text-xl font-black tracking-tight text-white">
              كارستايل
            </span>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-amber-400/90 uppercase">
              CAR STYLE
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={phoneLink}
            className="px-4 py-2.5 rounded-xl text-sm font-bold text-slate-200 border border-white/10 hover:border-white/25 hover:bg-white/[0.05] transition-all"
          >
            اتصل بنا
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-sm font-extrabold text-slate-950 bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 transition-all"
          >
            احجز موعدك
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0a0e17]/98 backdrop-blur-xl px-4 py-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-bold text-slate-200 hover:bg-white/[0.06] hover:text-amber-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-3 border-t border-white/[0.08] grid grid-cols-2 gap-3">
            <a
              href={phoneLink}
              onClick={() => setMenuOpen(false)}
              className="text-center py-3 rounded-xl text-sm font-bold text-slate-100 border border-white/15 bg-white/[0.04]"
            >
              اتصل الآن
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="text-center py-3 rounded-xl text-sm font-extrabold text-slate-950 bg-gradient-to-l from-amber-400 to-amber-300"
            >
              احجز واتساب
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
