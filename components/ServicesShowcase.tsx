"use client";

import { useState } from "react";
import { ServiceFinishVisual } from "./ServiceVisuals";

export type ServiceId = "matte-rubber" | "rims" | "interior" | "black-edition";

interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: [string, string, string];
  metrics: {
    durability: number;
    precision: number;
    uniqueness: number;
  };
  idealFor: string;
  finishType: string;
  accentBorder: string;
  hoverTitleColor: string;
  accentBg: string;
  ctaStyle: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "matte-rubber",
    number: "01",
    title: "رش مطفي مطاطي",
    subtitle: "MATTE PEELABLE RUBBER PAINT",
    badge: "قابل للإزالة + حماية",
    description:
      "طلاء مطفي مطاطي متطور يمنح سيارتك إطلالة رياضية مطفية فاخرة مع حماية فعّالة لبوية الوكالة الأصلية، وقابل للإزالة بالكامل متى رغبت دون أي أثر.",
    features: [
      "ملمس مطفي مخملي متجانس يقاوم حرارة شمس الرياض",
      "يحمي الطلاء الأصلي للسيارة ويمكن إزالته بأمان تام",
      "ضمان سنتين على ثبات اللون وجودة الالتصاق",
    ],
    metrics: { durability: 96, precision: 95, uniqueness: 98 },
    idealFor: "تجديد لون السيارة بلمسة مطفية فاخرة مع الحفاظ على بوية الوكالة",
    finishType: "مطفي مطاطي مرن قابل للإزالة",
    accentBorder: "hover:border-emerald-400/50",
    hoverTitleColor: "group-hover:text-emerald-300",
    accentBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    ctaStyle: "border-emerald-400/40 hover:bg-emerald-400 hover:text-slate-950",
  },
  {
    id: "rims",
    number: "02",
    title: "رش جنوط",
    subtitle: "ALLOY RIM REFINISHING",
    badge: "مقاوم للحرارة",
    description:
      "تجديد ورش الجنوط بدهانات حرارية احترافية تتحمل حرارة الفرامل وعوامل الطريق، لإخفاء الخدوش وتحويل جنوط سيارتك إلى مظهر رياضي متقن.",
    features: [
      "دهانات حرارية عالية الثبات مقاومة للغسيل والأتربة",
      "صنفرة ومعالجة الحكات والخدوش قبل الرش بدقة عالية",
      "ضمان سنتين مع خيارات أسود، مطفي، فيراني، وبرونزي",
    ],
    metrics: { durability: 97, precision: 96, uniqueness: 92 },
    idealFor: "تجديد الجنوط المتضررة أو ترقية المظهر الرياضي للسيارة",
    finishType: "طلاء حراري مخصص للجنوط والسبائك",
    accentBorder: "hover:border-amber-400/50",
    hoverTitleColor: "group-hover:text-amber-300",
    accentBg: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    ctaStyle: "border-amber-400/40 hover:bg-amber-400 hover:text-slate-950",
  },
  {
    id: "interior",
    number: "03",
    title: "رش الديكورات الداخلية",
    subtitle: "INTERIOR TRIM PAINTING",
    badge: "تشطيب داخلي فاخر",
    description:
      "إعادة تجديد وتغيير لون الديكورات الداخلية للمقصورة (الكونسول، فتحات التكييف، وتطعيمات الأبواب والطبلون) بدقة فائقة تمنح داخليتك أناقة متجددة.",
    features: [
      "فك وعزل احترافي لقطع الديكور لضمان نظافة المقصورة",
      "تشطيب ناعم مقاوم للخدش ولمس اليد اليومي",
      "ضمان سنتين على ثبات اللون ونقاء التشطيب الداخلي",
    ],
    metrics: { durability: 94, precision: 98, uniqueness: 95 },
    idealFor: "إزالة بهتان وخدوش الديكورات الداخلية أو تخصيص ألوان المقصورة",
    finishType: "طلاء ديكورات داخلية عالي الدقة (بيانو بلاك / ساتان / مخصص)",
    accentBorder: "hover:border-blue-400/50",
    hoverTitleColor: "group-hover:text-blue-300",
    accentBg: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    ctaStyle: "border-blue-400/40 hover:bg-blue-500 hover:text-white",
  },
  {
    id: "black-edition",
    number: "04",
    title: "رش بلاك اديشن (Black Edition)",
    subtitle: "FULL BLACKOUT PACKAGE",
    badge: "تحويل فئة رياضية",
    description:
      "تحويل كامل لملحقات سيارتك الخارجية إلى فئة Black Edition عبر رش الشبك الأمامي، النيكل، أطر النوافذ، المرايا، والشعارات بالأسود الفاخر المتناسق.",
    features: [
      "إلغاء النيكل والكروم (Chrome Delete) باحترافية عالية",
      "تناسق تام بين الشبك، المرايا، الإطارات، والزوائد",
      "ضمان سنتين على عدم التقشير وثبات اللون الأسود",
    ],
    metrics: { durability: 96, precision: 97, uniqueness: 99 },
    idealFor: "تحويل مظهر السيارة بالكامل إلى فئة Black Edition الرياضية الفاخرة",
    finishType: "بكج أسود فاخر (لامع أو مطفي حسب اختيارك)",
    accentBorder: "hover:border-slate-300/50",
    hoverTitleColor: "group-hover:text-amber-200",
    accentBg: "bg-white/10 text-slate-100 border-white/25",
    ctaStyle: "border-white/30 hover:bg-white hover:text-slate-950",
  },
];

export default function ServicesShowcase({ whatsappBase }: { whatsappBase: string }) {
  const [activeId, setActiveId] = useState<ServiceId>("matte-rubber");
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const getWhatsAppUrl = (serviceTitle: string) => {
    const message = encodeURIComponent(
      `السلام عليكم مركز كارستايل، أرغب بالاستفسار وحجز موعد لخدمة (${serviceTitle}) مع ضمان السنتين.`
    );
    return `${whatsappBase}&text=${message}`;
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold mb-5">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            ضمان سنتين على جميع الأعمال
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            خدماتنا الأربع المتخصصة
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            نركز كامل خبرتنا ومعداتنا في أربع خدمات احترافية لرش وتجميل السيارات بالرياض، مع{" "}
            <strong className="text-amber-300 font-bold">ضمان سنتين شامل</strong> على جميع الأعمال.
          </p>
        </div>

        {/* Interactive Service Explorer Strip */}
        <div className="mb-14 rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#111726]/90 to-[#0b0f19]/90 p-5 sm:p-7 shadow-2xl">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20"
                      : "bg-white/[0.03] text-slate-300 border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span className="ml-2 opacity-70 text-xs">{service.number}</span>
                  {service.title}
                </button>
              );
            })}
          </div>

          {/* Live Spec Comparison Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#070a12]/70 rounded-2xl p-5 sm:p-6 border border-white/[0.06]">
            <div className="lg:col-span-7 space-y-3 text-right">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {activeService.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${activeService.accentBg}`}>
                  {activeService.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400/15 text-amber-300 border border-amber-400/35">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  ضمان سنتين
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeService.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
                <span>
                  <strong className="text-slate-200">نوع التشطيب:</strong> {activeService.finishType}
                </span>
                <span>
                  <strong className="text-slate-200">الأنسب لـ:</strong> {activeService.idealFor}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3.5 border-t lg:border-t-0 lg:border-r border-white/[0.08] pt-5 lg:pt-0 lg:pr-6">
              {[
                { label: "الثبات ومقاومة الحرارة", value: activeService.metrics.durability, bar: "from-emerald-400 to-teal-500" },
                { label: "دقة العزل والتشطيب", value: activeService.metrics.precision, bar: "from-blue-400 to-cyan-400" },
                { label: "الفخامة والحضور البصري", value: activeService.metrics.uniqueness, bar: "from-amber-300 to-amber-500" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-300">{stat.label}</span>
                    <span className="text-amber-300">{stat.value}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-l ${stat.bar} transition-all duration-500`}
                      style={{ width: `${stat.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Symmetrical Uniform-Dimension Service Cards (Clean 2x2 Grid on Desktop & Tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              onClick={() => setActiveId(service.id)}
              className={`group flex flex-col rounded-3xl overflow-hidden bg-[#0d121e] border border-white/[0.08] ${service.accentBorder} shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer`}
            >
              {/* Photorealistic Studio Car/Rim/Interior Visual */}
              <div className="relative">
                <ServiceFinishVisual id={service.id} />

                {/* Top Right Number & Service Tag */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2 z-20">
                  <span className="w-8 h-8 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-xs font-black text-white">
                    {service.number}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border ${service.accentBg}`}>
                    {service.badge}
                  </span>
                </div>

                {/* Top Left 2-Year Warranty Shield Badge */}
                <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/95 text-slate-950 text-[11px] font-black shadow-lg shadow-black/40">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>ضمان سنتين</span>
                </div>
              </div>

              {/* Card Body — Uniform height & spacing */}
              <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-3">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase mb-1">
                      {service.subtitle}
                    </p>
                    <h3 className={`text-2xl font-black text-white ${service.hoverTitleColor} transition-colors`}>
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-slate-400 text-sm sm:text-[15px] leading-7 mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-7 border-t border-white/[0.07] pt-5">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <span className="mt-1 shrink-0 w-4 h-4 rounded-full bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer CTA */}
                <a
                  href={getWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full py-3.5 px-4 rounded-2xl border text-sm font-extrabold text-white bg-white/[0.03] transition-all duration-300 flex items-center justify-center gap-2 ${service.ctaStyle}`}
                >
                  <span>احجز {service.title} الآن</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
