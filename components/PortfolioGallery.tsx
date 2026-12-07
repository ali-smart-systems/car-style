"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getWhatsAppBookingUrl,
  SERVICES_DATA,
  type GalleryItem,
  type ServiceId,
} from "@/lib/siteData";

type FilterValue = "all" | ServiceId;

interface PortfolioGalleryProps {
  items: GalleryItem[];
  title: string;
  subtitle: string;
  badgeText?: string;
  showFilterTabs?: boolean;
  sectionId?: string;
  servicePageLink?: boolean;
}

const FILTER_TABS: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "جميع الأعمال" },
  { id: "rubber-matte-spray", label: "رش مطفي مطاطي" },
  { id: "rims-painting", label: "رش جنوط" },
  { id: "interior-trim-painting", label: "رش الديكورات الداخلية" },
  { id: "black-edition", label: "رش بلاك اديشن" },
];

export default function PortfolioGallery({
  items,
  title,
  subtitle,
  badgeText = "معرض أعمالنا الحقيقي بالرياض",
  showFilterTabs = false,
  sectionId = "gallery",
  servicePageLink = false,
}: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (!showFilterTabs || activeFilter === "all") return items;
    return items.filter(
      (item) =>
        item.primaryService === activeFilter ||
        item.services.includes(activeFilter)
    );
  }, [items, activeFilter, showFilterTabs]);

  const getTabCount = (tabId: FilterValue): number => {
    if (tabId === "all") return items.length;
    return items.filter(
      (item) => item.primaryService === tabId || item.services.includes(tabId)
    ).length;
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const activeServiceObj =
    activeFilter !== "all"
      ? SERVICES_DATA.find((s) => s.id === activeFilter)
      : null;

  return (
    <section
      id={sectionId}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            {badgeText}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            {title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs (Home Page Unified Gallery) */}
        {showFilterTabs && (
          <div className="mb-10 flex flex-col items-center gap-4">
            <div
              role="tablist"
              aria-label="تصفية معرض الأعمال حسب الخدمة"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 p-2 rounded-2xl bg-[#0d121e] border border-white/[0.08]"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                const count = getTabCount(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? "bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-black ${
                        isSelected
                          ? "bg-slate-950/15 text-slate-950"
                          : "bg-white/[0.07] text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {servicePageLink && activeServiceObj && (
              <Link
                href={activeServiceObj.slug}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-300 hover:text-amber-200 transition-colors"
              >
                <span>
                  انتقل إلى صفحة خدمة {activeServiceObj.title} الكاملة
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
            )}
          </div>
        )}

        {/* Dense Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#0d121e] border border-white/[0.08] hover:border-amber-400/45 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Photo container (aspect-[4/3] naturally frames the subject cleanly) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080b13]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d121e] via-transparent to-black/35" />

                {/* Top Right Service Tag */}
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-extrabold text-amber-300">
                  {item.tag}
                </span>

                {/* Top Left Zoom Icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 z-10 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-slate-200 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors flex items-center justify-center"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>

                {/* Bottom Execution Location Tag */}
                <span className="absolute bottom-2.5 right-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-bold text-slate-200 w-fit max-w-[calc(100%-1.5rem)] truncate">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    className="text-amber-400 shrink-0"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="truncate">{item.location}</span>
                </span>
              </div>

              {/* Card Text */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-white group-hover:text-amber-300 transition-colors leading-snug mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightboxItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#0c111d] border border-white/15 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="إغلاق المعاينة"
                className="absolute top-4 left-4 z-20 w-10 h-10 rounded-xl bg-black/70 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* Image Stage */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#06080f]">
                <Image
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain bg-black"
                />

                {/* Prev / Next Controls */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="الصورة السابقة"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-black/70 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredItems.length
                        )
                      }
                      aria-label="الصورة التالية"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-black/70 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Modal Footer Details */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs font-extrabold">
                      {activeLightboxItem.tag}
                    </span>
                    <span className="text-xs text-slate-300 font-semibold">
                      {activeLightboxItem.location}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({lightboxIndex + 1} / {filteredItems.length})
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {activeLightboxItem.caption}
                  </p>
                </div>

                <a
                  href={getWhatsAppBookingUrl(activeLightboxItem.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm text-center transition-colors"
                >
                  اطلب نفس هذا العمل عبر واتساب
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
