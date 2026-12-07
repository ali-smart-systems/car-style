"use client";

import { useState } from "react";
import Link from "next/link";
import {
  getWhatsAppBookingUrl,
  SERVICES_DATA,
  type ServiceId,
} from "@/lib/siteData";
import { ServiceFinishVisual } from "./ServiceVisuals";

export default function ServicesShowcase() {
  const [activeId, setActiveId] = useState<ServiceId>("rubber-matte-spray");
  const activeService =
    SERVICES_DATA.find((s) => s.id === activeId) ?? SERVICES_DATA[0];

  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold mb-5">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            ضمان سنتين على جميع الأعمال
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            خدماتنا الأربع المتخصصة
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            نركز كامل خبرتنا ومعداتنا في أربع خدمات احترافية لرش وتجميل السيارات
            بالرياض، مع{" "}
            <strong className="text-amber-300 font-bold">ضمان سنتين شامل</strong>{" "}
            على جميع الأعمال. اختر أي خدمة لاستعراض تفاصيلها ومعرض أعمالها
            الكامل.
          </p>
        </div>

        {/* Interactive Service Explorer Strip */}
        <div className="mb-14 rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#111726]/90 to-[#0b0f19]/90 p-5 sm:p-7 shadow-2xl">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7">
            {SERVICES_DATA.map((service) => {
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
                  <span className="ml-2 opacity-70 text-xs">
                    {service.number}
                  </span>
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
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${activeService.accentBg}`}
                >
                  {activeService.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400/15 text-amber-300 border border-amber-400/35">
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
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeService.shortDescription}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
                <span>
                  <strong className="text-slate-200">نوع التشطيب:</strong>{" "}
                  {activeService.finishType}
                </span>
                <span>
                  <strong className="text-slate-200">الأنسب لـ:</strong>{" "}
                  {activeService.idealFor}
                </span>
              </div>
              <div className="pt-2">
                <Link
                  href={activeService.slug}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-400/40 text-xs sm:text-sm font-extrabold transition-all"
                >
                  <span>
                    عرض صفحة {activeService.title} ومعرض الأعمال الكامل
                  </span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3.5 border-t lg:border-t-0 lg:border-r border-white/[0.08] pt-5 lg:pt-0 lg:pr-6">
              {[
                {
                  label: "الثبات ومقاومة الحرارة",
                  value: activeService.metrics.durability,
                  bar: "from-emerald-400 to-teal-500",
                },
                {
                  label: "دقة العزل والتشطيب",
                  value: activeService.metrics.precision,
                  bar: "from-blue-400 to-cyan-400",
                },
                {
                  label: "الفخامة والحضور البصري",
                  value: activeService.metrics.uniqueness,
                  bar: "from-amber-300 to-amber-500",
                },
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
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              onClick={() => setActiveId(service.id)}
              className={`group flex flex-col rounded-3xl overflow-hidden bg-[#0d121e] border border-white/[0.08] ${service.accentBorder} shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300`}
            >
              {/* Photorealistic Studio Car/Rim/Interior Visual */}
              <Link
                href={service.slug}
                onClick={(e) => e.stopPropagation()}
                className="relative block"
                aria-label={`استعراض صفحة خدمة ${service.title}`}
              >
                <ServiceFinishVisual id={service.id} />

                {/* Top Right Number & Service Tag */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2 z-20">
                  <span className="w-8 h-8 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-xs font-black text-white">
                    {service.number}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border ${service.accentBg}`}
                  >
                    {service.badge}
                  </span>
                </div>

                {/* Top Left 2-Year Warranty Shield Badge */}
                <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/95 text-slate-950 text-[11px] font-black shadow-lg shadow-black/40">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>ضمان سنتين</span>
                </div>
              </Link>

              {/* Card Body — Uniform height & spacing */}
              <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-3">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase mb-1">
                      {service.englishSubtitle}
                    </p>
                    <Link
                      href={service.slug}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block"
                    >
                      <h3
                        className={`text-2xl font-black text-white ${service.hoverTitleColor} transition-colors`}
                      >
                        {service.title}
                      </h3>
                    </Link>
                  </div>

                  <p className="text-slate-400 text-sm sm:text-[15px] leading-7 mb-5">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2.5 mb-7 border-t border-white/[0.07] pt-5">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        <span className="mt-1 shrink-0 w-4 h-4 rounded-full bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer CTAs: Direct Link to Dedicated Service Page + WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href={service.slug}
                    onClick={(e) => e.stopPropagation()}
                    className={`py-3.5 px-4 rounded-2xl border text-sm font-extrabold text-white bg-white/[0.04] transition-all duration-300 flex items-center justify-center gap-2 ${service.ctaStyle}`}
                  >
                    <span>التفاصيل والأعمال</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                  </Link>

                  <a
                    href={getWhatsAppBookingUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-black transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/15"
                  >
                    <span>احجز عبر واتساب</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
