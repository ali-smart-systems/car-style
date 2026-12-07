"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES_DATA, type ServiceId } from "@/lib/siteData";

export default function HeroCarShowcase() {
  const [selectedKey, setSelectedKey] = useState<ServiceId>("rubber-matte-spray");
  const finish =
    SERVICES_DATA.find((item) => item.id === selectedKey) ?? SERVICES_DATA[0];

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#12192b]/95 to-[#090d16]/95 p-5 sm:p-6 shadow-2xl overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 w-56 h-56 rounded-full bg-blue-500/15 blur-3xl" />

      <div className="relative z-10">
        {/* Studio Header */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-black tracking-[0.22em] text-amber-400 uppercase">
              CAR STYLE GALLERY
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              استعرض خدماتنا الأربع المتخصصة
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black bg-amber-400/15 text-amber-300 border border-amber-400/35">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            ضمان سنتين
          </span>
        </div>

        {/* Interactive 4-Service Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-4 p-1 rounded-2xl bg-[#070a12] border border-white/[0.07]">
          {SERVICES_DATA.map((item) => {
            const active = item.id === selectedKey;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedKey(item.id)}
                className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>

        {/* High-Resolution Studio Photograph Viewport */}
        <Link
          href={finish.slug}
          className="group relative block aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#070a12] mb-5 shadow-inner"
        >
          <Image
            key={finish.id}
            src={finish.heroImage}
            alt={finish.heroAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
          <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 text-xs font-extrabold text-white group-hover:text-amber-300 transition-colors">
              {finish.title} ←
            </span>
            <span className="text-[10px] font-bold tracking-[0.16em] text-amber-300/90 uppercase bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-400/25">
              {finish.captionCode}
            </span>
          </div>
        </Link>

        {/* 4 Trust Metrics Grid (Featuring 2-Year Warranty prominently) */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-amber-400/10 border border-amber-400/30 p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-amber-300">
              ضمان سنتين
            </p>
            <p className="text-xs text-amber-100/80 mt-0.5">على جميع الأعمال</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-white">4.9 / 5</p>
            <p className="text-xs text-slate-400 mt-0.5">
              تقييم قوقل (+87 عميل)
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-blue-300">
              4 خدمات
            </p>
            <p className="text-xs text-slate-400 mt-0.5">تخصص دقيق ومباشر</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-emerald-300">
              الرياض
            </p>
            <p className="text-xs text-slate-400 mt-0.5">حي الغرابي — يومياً</p>
          </div>
        </div>
      </div>
    </div>
  );
}
