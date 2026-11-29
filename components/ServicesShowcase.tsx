"use client";

import { useState } from "react";
import { ServiceFinishVisual } from "./ServiceVisuals";

export type ServiceId = "matte" | "rubber" | "rims" | "oem" | "gloss";

interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: [string, string, string];
  metrics: {
    gloss: number;
    protection: number;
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
    id: "matte",
    number: "01",
    title: "الرش المطفي",
    subtitle: "MATTE SATIN FINISH",
    badge: "فخامة هادئة",
    description:
      "طلاء مطفي ناعم يمنح سيارتك حضوراً رياضياً جريئاً بملمس مخملي متجانس يبرز خطوط وتفاصيل الهيكل بدون انعكاسات مزعجة.",
    features: [
      "توزيع متساوٍ وملمس مخملي خالٍ من البقع",
      "مقاومة عالية لأشعة الشمس وحرارة الرياض",
      "خيارات ألوان مطفية عصرية (أسود، رمادي، زيتي، خاص)",
    ],
    metrics: { gloss: 18, protection: 90, uniqueness: 96 },
    idealFor: "الباحثين عن مظهر رياضي فاخر ومختلف عن الطلاء التقليدي",
    finishType: "مطفي مخملي / ساتان متوازن",
    accentBorder: "hover:border-slate-400/50",
    hoverTitleColor: "group-hover:text-slate-200",
    accentBg: "bg-slate-400/15 text-slate-200 border-slate-400/30",
    ctaStyle: "border-slate-500/40 hover:bg-slate-200 hover:text-slate-950",
  },
  {
    id: "rubber",
    number: "02",
    title: "الرش المطاطي",
    subtitle: "PEELABLE RUBBER COAT",
    badge: "قابل للإزالة",
    description:
      "طبقة طلاء مطاطي مرن تغيّر لون سيارتك بالكامل مع الحفاظ على بوية الوكالة الأصلية، ويمكن إزالتها بسهولة متى رغبت دون أثر.",
    features: [
      "حماية فعّالة لبوية الوكالة من الخدوش والسافي",
      "قابل للإزالة بالكامل دون الإضرار بالطلاء الأصلي",
      "سماكة مدروسة وتغطية مرنة لجميع تفاصيل البودي",
    ],
    metrics: { gloss: 35, protection: 95, uniqueness: 92 },
    idealFor: "من يرغب بتجديد لون السيارة مع الحفاظ الكامل على طلاء الوكالة",
    finishType: "طبقة مطاطية مرنة قابلة للتقشير",
    accentBorder: "hover:border-emerald-400/50",
    hoverTitleColor: "group-hover:text-emerald-300",
    accentBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    ctaStyle: "border-emerald-500/40 hover:bg-emerald-400 hover:text-slate-950",
  },
  {
    id: "rims",
    number: "03",
    title: "رش الجنوط",
    subtitle: "ALLOY RIM REFINISHING",
    badge: "مقاوم للحرارة",
    description:
      "تجديد ورش الجنوط بدهانات حرارية متخصصة تتحمل حرارة الفرامل وعوامل الطريق، لإعادة بريق الجنوط أو تحويلها لألوان رياضية مميزة.",
    features: [
      "دهانات مقاومة لحرارة الفرامل والأتربة والغسيل",
      "معالجة الخدوش والحكات قبل الرش لسطح ناعم",
      "متوفر بلمسات أسود لامع، مطفي، فيراني، وبرونزي",
    ],
    metrics: { gloss: 82, protection: 94, uniqueness: 88 },
    idealFor: "تجديد الجنوط المخدوشة أو إضفاء لمسة رياضية متكاملة",
    finishType: "طلاء حراري مخصص للسبائك والجنوط",
    accentBorder: "hover:border-amber-400/50",
    hoverTitleColor: "group-hover:text-amber-300",
    accentBg: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    ctaStyle: "border-amber-400/40 hover:bg-amber-400 hover:text-slate-950",
  },
  {
    id: "oem",
    number: "04",
    title: "رش وكالة",
    subtitle: "OEM FACTORY STANDARD",
    badge: "مطابقة بالكمبيوتر",
    description:
      "رش احترافي داخل فرن حراري مع خلط ومطابقة كود اللون الأصلي بالكمبيوتر لتعود سيارتك بنفس درجة وجودة ولمعان المصنع.",
    features: [
      "مطابقة دقيقة لكود اللون الأصلي عبر أنظمة الكمبيوتر",
      "رش وتجفيف داخل فرن حراري معزول عن الغبار",
      "تجانس تام مع باقي أجزاء السيارة بدون فرق لون",
    ],
    metrics: { gloss: 90, protection: 96, uniqueness: 85 },
    idealFor: "إعادة السيارة لحالة الوكالة بدقة لونية مطابقة للمصنع",
    finishType: "طلاء فرن حراري مطابق لمعيار المصنع",
    accentBorder: "hover:border-blue-400/50",
    hoverTitleColor: "group-hover:text-blue-300",
    accentBg: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    ctaStyle: "border-blue-400/40 hover:bg-blue-500 hover:text-white",
  },
  {
    id: "gloss",
    number: "05",
    title: "رش لمعة",
    subtitle: "HIGH-GLOSS MIRROR COAT",
    badge: "بريق مرآوي عميق",
    description:
      "طبقات لكر لامع عالية النقاء تمنح الطلاء عمقاً استثنائياً وانعكاساً مرآوياً فائق الوضوح يعيد للسيارة حيويتها وكأنها جديدة تماماً.",
    features: [
      "طبقة لكر عالي الصلابة لعمق لوني وبريق لافت",
      "مقاومة عالية للاصفرار والبهتان الناتج عن الشمس",
      "توحيد كامل للمعة الهيكل وحماية إضافية للون",
    ],
    metrics: { gloss: 100, protection: 92, uniqueness: 90 },
    idealFor: "إحياء الطلاء الباهت والوصول لأعلى درجة لمعان مرآوي",
    finishType: "لكر فائق اللمعان بعمق انعكاس عالٍ",
    accentBorder: "hover:border-cyan-400/50",
    hoverTitleColor: "group-hover:text-cyan-300",
    accentBg: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    ctaStyle: "border-cyan-400/40 hover:bg-cyan-400 hover:text-slate-950",
  },
];

export default function ServicesShowcase({ whatsappBase }: { whatsappBase: string }) {
  const [activeId, setActiveId] = useState<ServiceId>("matte");
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const getWhatsAppUrl = (serviceTitle: string) => {
    const message = encodeURIComponent(
      `السلام عليكم مركز كارستايل، أرغب بالاستفسار وحجز موعد لخدمة (${serviceTitle}).`
    );
    return `${whatsappBase}&text=${message}`;
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs sm:text-sm font-bold mb-5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            تخصص دقيق في فن طلاء السيارات
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            خدماتنا الخمس الأساسية
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            نركز كامل خبرتنا ومعداتنا في خمس خدمات متخصصة لرش السيارات بأعلى معايير الجودة والاتقان في الرياض.
          </p>
        </div>

        {/* Interactive Finish Explorer Strip */}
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
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {activeService.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${activeService.accentBg}`}>
                  {activeService.badge}
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeService.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
                <span>
                  <strong className="text-slate-200">نوع اللمسة:</strong> {activeService.finishType}
                </span>
                <span>
                  <strong className="text-slate-200">الأنسب لـ:</strong> {activeService.idealFor}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3.5 border-t lg:border-t-0 lg:border-r border-white/[0.08] pt-5 lg:pt-0 lg:pr-6">
              {[
                { label: "درجة اللمعان والانعكاس", value: activeService.metrics.gloss, bar: "from-cyan-400 to-blue-500" },
                { label: "الثبات ومقاومة العوامل", value: activeService.metrics.protection, bar: "from-emerald-400 to-teal-500" },
                { label: "التميّز والحضور البصري", value: activeService.metrics.uniqueness, bar: "from-amber-300 to-amber-500" },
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

        {/* 5 Uniform-Dimension Service Cards (3 top + 2 centered bottom on desktop, exact identical card size) */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              onClick={() => setActiveId(service.id)}
              className={`group w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.25rem)] flex flex-col rounded-3xl overflow-hidden bg-[#0d121e] border border-white/[0.08] ${service.accentBorder} shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer`}
            >
              {/* High-Detail Custom SVG/CSS Realistic Car & Wheel Visual */}
              <div className="relative">
                <ServiceFinishVisual id={service.id} />
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2 z-20">
                  <span className="w-8 h-8 rounded-xl bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-xs font-black text-white">
                    {service.number}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border ${service.accentBg}`}>
                    {service.badge}
                  </span>
                </div>
              </div>

              {/* Card Body — Uniform height & spacing */}
              <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-3">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase mb-1">
                      {service.subtitle}
                    </p>
                    <h3 className={`text-2xl font-black text-white ${service.hoverTitleColor} transition-colors`}>
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-slate-400 text-sm leading-7 mb-5 min-h-[5.25rem]">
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
