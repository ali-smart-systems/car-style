import Image from "next/image";
import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import FloatingContactDock from "@/components/FloatingContactDock";
import Footer from "@/components/Footer";
import InAppWarning from "@/components/InAppWarning";
import Navbar from "@/components/Navbar";
import PortfolioGallery from "@/components/PortfolioGallery";
import {
  ALL_RIYADH_AREAS,
  getServiceById,
  getServiceGallery,
  getWhatsAppBookingUrl,
  GOOGLE_MAPS_LINK,
  IFRAME_SRC,
  PHONE_DISPLAY,
  PHONE_LINK,
  RIYADH_ZONES,
  SERVICES_DATA,
  SITE_URL,
  type ServiceId,
} from "@/lib/siteData";

interface ServicePageTemplateProps {
  serviceId: ServiceId;
}

export default function ServicePageTemplate({
  serviceId,
}: ServicePageTemplateProps) {
  const service = getServiceById(serviceId);
  const galleryItems = getServiceGallery(serviceId);
  const otherServices = SERVICES_DATA.filter((s) => s.id !== serviceId);
  const serviceWhatsApp = getWhatsAppBookingUrl(service.title);
  const pageUrl = `${SITE_URL}${service.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRepair",
        "@id": `${SITE_URL}/#autorepair`,
        name: "مركز كارستايل بالرياض - Car Style",
        url: SITE_URL,
        telephone: "+966553368215",
        image: `${SITE_URL}${service.heroImage}`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "حي الغرابي",
          addressLocality: "الرياض",
          addressRegion: "الرياض",
          addressCountry: "SA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 24.6472152,
          longitude: 46.7202241,
        },
        areaServed: ALL_RIYADH_AREAS.map((area) => ({
          "@type": "Place",
          name: `${area} - الرياض`,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            opens: "09:00",
            closes: "23:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "14:00",
            closes: "23:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "87",
        },
        sameAs: [
          GOOGLE_MAPS_LINK,
          "https://g.page/r/Cd_j_pTnHdnuEBI/review",
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        serviceType: service.title,
        name: `${service.title} في الرياض — مركز كارستايل (ضمان سنتين)`,
        description: service.longDescription,
        url: pageUrl,
        image: `${SITE_URL}${service.heroImage}`,
        provider: {
          "@id": `${SITE_URL}/#autorepair`,
        },
        areaServed: {
          "@type": "City",
          name: "الرياض",
        },
        termsOfService: service.warrantyText,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `خيارات ${service.title}`,
          itemListElement: service.popularOptions.map((option) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: option,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <InAppWarning />
      <Navbar whatsappLink={serviceWhatsApp} phoneLink={PHONE_LINK} />
      <FloatingContactDock />

      <main>
        {/* SERVICE HERO */}
        <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-white/[0.06]">
          <div className="pointer-events-none absolute inset-0 studio-grid opacity-60" />
          <div className="pointer-events-none absolute -top-36 right-1/2 translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-b from-amber-500/15 via-blue-600/10 to-transparent blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <nav
              aria-label="مسار التنقل"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400 mb-7"
            >
              <Link
                href="/"
                className="hover:text-amber-300 transition-colors font-semibold"
              >
                الرئيسية
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-amber-300 font-bold">{service.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Text Column */}
              <div className="lg:col-span-7 text-right">
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${service.accentBg}`}
                  >
                    {service.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-l from-amber-400/20 to-amber-500/10 border border-amber-400/45 text-xs font-black text-amber-300">
                    <svg
                      width="14"
                      height="14"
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
                    ضمان سنتين على العمل والثبات
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-bold text-slate-300">
                    الرياض — حي الغرابي
                  </span>
                </div>

                <p className="text-xs font-bold tracking-[0.22em] text-amber-400/90 uppercase mb-2">
                  {service.englishSubtitle}
                </p>

                <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.2] tracking-tight mb-5">
                  {service.title} بالرياض
                  <span className="block mt-1.5 text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-amber-400 to-blue-400">
                    جودة احترافية وضمان سنتين
                  </span>
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-8 mb-7 max-w-2xl">
                  {service.longDescription}
                </p>

                {/* Quick Specs Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-2xl">
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
                    <p className="text-[11px] font-bold text-amber-400 mb-1">
                      نوع التشطيب
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      {service.finishType}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
                    <p className="text-[11px] font-bold text-amber-400 mb-1">
                      مدة التنفيذ المتوقعة
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      {service.executionTime}
                    </p>
                  </div>
                </div>

                {/* Direct Contact CTAs */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={serviceWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:-translate-y-0.5 transition-all text-center"
                  >
                    احجز {service.title} عبر واتساب
                  </a>

                  <a
                    href={PHONE_LINK}
                    className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-blue-600/90 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base border border-blue-400/30 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <span>اتصل الآن:</span>
                    <span dir="ltr">{PHONE_DISPLAY}</span>
                  </a>

                  <a
                    href="#service-gallery"
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-slate-100 font-bold text-sm sm:text-base transition-all text-center"
                  >
                    معرض الأعمال ({galleryItems.length} صورة)
                  </a>
                </div>
              </div>

              {/* Hero Studio Visual Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-white/12 bg-[#0e1422] shadow-2xl">
                  <div className="relative aspect-[4/3] w-full bg-[#070a12]">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1422] via-transparent to-black/25" />
                    <div className="absolute bottom-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 text-xs font-extrabold text-white">
                        {service.title}
                      </span>
                      <span className="px-3 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-black">
                        ضمان سنتين
                      </span>
                    </div>
                  </div>

                  {/* Performance Bars */}
                  <div className="p-5 sm:p-6 space-y-3.5">
                    {[
                      {
                        label: "الثبات ومقاومة حرارة الرياض",
                        value: service.metrics.durability,
                        bar: "from-emerald-400 to-teal-500",
                      },
                      {
                        label: "دقة العزل والتشطيب",
                        value: service.metrics.precision,
                        bar: "from-blue-400 to-cyan-400",
                      },
                      {
                        label: "الفخامة والحضور البصري",
                        value: service.metrics.uniqueness,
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
                            className={`h-full rounded-full bg-gradient-to-l ${stat.bar}`}
                            style={{ width: `${stat.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTENSIVE SERVICE GALLERY GRID */}
        <PortfolioGallery
          sectionId="service-gallery"
          items={galleryItems}
          badgeText={`معرض أعمال ${service.title} — محل كارستايل حي الغرابي (${galleryItems.length} صورة)`}
          title={`نماذج وأعمال ${service.title} المنفذة في محل كارستايل`}
          subtitle={`تصفح أحدث أعمال ${service.title} المنفذة داخل محل كارستايل بحي الغرابي، الرياض بضمان سنتين — ونستقبل عملاءنا من جميع أحياء الرياض (اضغط على أي صورة للتكبير والطلب المباشر).`}
        />

        {/* BENEFITS & POPULAR OPTIONS */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-3">
                لماذا تختار كارستايل؟
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                مميزات خدمة {service.title} في مركز كارستايل
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                {service.warrantyText} — بإشراف مباشر من محمد الرباحي في حي
                الغرابي بالرياض.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              {service.detailedBenefits.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className="rounded-3xl p-6 sm:p-7 bg-[#0f1524] border border-white/[0.08] hover:border-amber-400/35 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-black text-sm mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-7">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Popular Colors & Finishes */}
            <div className="rounded-3xl p-6 sm:p-8 bg-[#0e1422] border border-white/[0.08]">
              <h3 className="text-xl font-black text-white mb-4">
                أبرز الألوان والخيارات المتوفرة لخدمة {service.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {service.popularOptions.map((opt) => (
                  <span
                    key={opt}
                    className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-bold text-slate-200"
                  >
                    {opt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXECUTION PROCESS + 2-YEAR WARRANTY BANNER */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-blue-400 uppercase mb-3">
                خطوات التنفيذ الدقيقة
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
                كيف ننفّذ {service.title} لسيارتك؟
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-3xl p-6 bg-[#0d121e] border border-white/[0.08] hover:border-amber-400/35 transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400/20 to-blue-500/10 border border-amber-400/25 flex items-center justify-center text-amber-300 font-black text-base mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-7">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* 2-Year Warranty Banner */}
            <div className="rounded-3xl border border-amber-400/40 bg-gradient-to-l from-amber-400/15 via-[#131a2a] to-[#0f1523] p-7 sm:p-10 shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-7 text-center lg:text-right">
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/25">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-black tracking-[0.2em] text-amber-300 uppercase mb-1">
                      2-YEAR OFFICIAL WARRANTY
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
                      ضمان سنتين على {service.title}
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                      {service.warrantyText}. احجز موعدك الآن واستمتع بخدمة
                      احترافية في الرياض مع ضمان مكتوب وراحة بال كاملة.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
                  <a
                    href={serviceWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm text-center transition-all"
                  >
                    احجز عبر واتساب
                  </a>
                  <a
                    href={PHONE_LINK}
                    className="px-6 py-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-extrabold text-sm text-center transition-all"
                  >
                    اتصل مباشرة
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIYADH NEIGHBORHOODS COVERAGE SEO SECTION */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase mb-3">
                تغطية شاملة لجميع أحياء الرياض
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
                نستقبل عملاءنا من جميع أحياء الرياض في مقرنا بحي الغرابي
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-8">
                {service.seoIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {RIYADH_ZONES.map((zone) => (
                <div
                  key={zone.region}
                  className="rounded-2xl p-5 bg-[#0f1524] border border-white/[0.08]"
                >
                  <p className="text-[11px] font-bold tracking-widest text-amber-400 uppercase mb-1">
                    {zone.enRegion}
                  </p>
                  <h3 className="text-lg font-black text-white mb-3">
                    {zone.region}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {zone.neighborhoods.map((n) => (
                      <span
                        key={n}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-bold text-slate-200"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 leading-6">
                    {zone.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Official Shop Location Card + Responsive Google Map */}
            <div className="rounded-3xl p-5 sm:p-7 bg-[#0e1422] border border-white/[0.09] shadow-2xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-amber-400 mb-1">
                    موقع المحل على الخريطة
                  </p>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    محل كارستايل — حي الغرابي، الرياض
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    السبت – الخميس: 9:00 ص – 11:00 م | الجمعة: 2:00 م – 11:00 م
                  </p>
                </div>

                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black transition-all shadow-lg shadow-amber-500/15"
                >
                  <span>عرض الاتجاهات</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <iframe
                title="موقع محل كارستايل لرش الديكورات الداخلية والجنوط - حي الغرابي، الرياض"
                src={IFRAME_SRC}
                className="w-full h-[320px] md:h-[420px] rounded-2xl overflow-hidden border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>

        {/* SERVICE FAQ */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-3">
                الأسئلة الشائعة
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white">
                أسئلة متكررة حول {service.title}
              </h2>
            </div>
            <FAQAccordion items={service.faqs} />
          </div>
        </section>

        {/* INTERNAL LINKING — THE OTHER 3 SERVICES */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-2">
                  خدماتنا الأخرى في كارستايل
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  تصفح باقي خدماتنا المتخصصة بضمان سنتين
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-extrabold text-amber-300 hover:text-amber-200 transition-colors"
              >
                العودة للصفحة الرئيسية ←
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={other.slug}
                  className={`group flex flex-col rounded-3xl overflow-hidden bg-[#0e1422] border border-white/[0.08] ${other.accentBorder} hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#070a12]">
                    <Image
                      src={other.heroImage}
                      alt={other.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1422] via-transparent to-black/30" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 text-amber-300 text-xs font-black border border-white/15">
                      {other.number} — ضمان سنتين
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors mb-2">
                        {other.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-6 mb-4">
                        {other.shortDescription}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                      <span>استعرض الخدمة ومعرض الأعمال</span>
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
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
