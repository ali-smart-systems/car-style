"use client";

import { useState } from "react";
import Image from "next/image";

type HeroFinishKey = "gloss" | "matte" | "rubber" | "oem" | "rims";

interface HeroFinishSpec {
  key: HeroFinishKey;
  label: string;
  fullTitle: string;
  tag: string;
  src: string;
  alt: string;
}

const HERO_FINISHES: HeroFinishSpec[] = [
  {
    key: "matte",
    label: "مطفي",
    fullTitle: "الرش المطفي",
    tag: "STEALTH MATTE",
    src: "/images/services/matte.jpg",
    alt: "الرش المطفي - سيارة رياضية بطلاء أسود فحمي مطفي في استوديو كارستايل",
  },
  {
    key: "rubber",
    label: "مطاطي",
    fullTitle: "الرش المطاطي",
    tag: "PEELABLE RUBBER",
    src: "/images/services/rubber.jpg",
    alt: "الرش المطاطي - سيارة عصرية بطلاء مطاطي قابل للإزالة لحماية الهيكل",
  },
  {
    key: "rims",
    label: "جنوط",
    fullTitle: "رش الجنوط",
    tag: "ALLOY RIMS",
    src: "/images/services/rims.jpg",
    alt: "رش الجنوط - جنط رياضي متعدد الأضلاع ومكابح حمراء احترافية",
  },
  {
    key: "oem",
    label: "وكالة",
    fullTitle: "رش وكالة",
    tag: "OEM FACTORY",
    src: "/images/services/oem.jpg",
    alt: "رش وكالة - سيارة فاخرة بطلاء مصنعي متجانس ومطابقة لونية دقيقة",
  },
  {
    key: "gloss",
    label: "لمعة",
    fullTitle: "رش لمعة",
    tag: "MIRROR GLOSS",
    src: "/images/services/gloss.jpg",
    alt: "رش لمعة - سيارة فاخرة بطلاء شديد اللمعان وبريق مرآتي عميق",
  },
];

export default function HeroCarShowcase() {
  const [selectedKey, setSelectedKey] = useState<HeroFinishKey>("matte");
  const finish =
    HERO_FINISHES.find((item) => item.key === selectedKey) ?? HERO_FINISHES[0];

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
              معاينة نتائج الطلاء للخدمات الخمس
            </span>
          </div>
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
            {finish.tag}
          </span>
        </div>

        {/* Interactive 5-Service Switcher */}
        <div className="grid grid-cols-5 gap-1.5 mb-4 p-1 rounded-2xl bg-[#070a12] border border-white/[0.07]">
          {HERO_FINISHES.map((item) => {
            const active = item.key === selectedKey;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelectedKey(item.key)}
                className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* High-Resolution Studio Photograph Viewport */}
        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#070a12] mb-5 shadow-inner">
          <Image
            key={finish.key}
            src={finish.src}
            alt={finish.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center transition-all duration-500"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
          <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between">
            <span className="px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-xs font-extrabold text-white">
              {finish.fullTitle}
            </span>
            <span className="text-[10px] font-bold tracking-[0.18em] text-amber-300/90 uppercase bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-400/20">
              HD STUDIO
            </span>
          </div>
        </div>

        {/* 4 Trust Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-amber-300">4.9 / 5</p>
            <p className="text-xs text-slate-400 mt-0.5">تقييم قوقل (+87 عميل)</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-white">5 خدمات</p>
            <p className="text-xs text-slate-400 mt-0.5">تخصص كامل في الرش</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-blue-300">100%</p>
            <p className="text-xs text-slate-400 mt-0.5">مطابقة لون بالكمبيوتر</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-center">
            <p className="text-lg sm:text-xl font-black text-emerald-300">الرياض</p>
            <p className="text-xs text-slate-400 mt-0.5">حي الغرابي — يومياً</p>
          </div>
        </div>
      </div>
    </div>
  );
}
