import type { Metadata } from "next";
import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import FloatingContactDock from "@/components/FloatingContactDock";
import Footer from "@/components/Footer";
import HeroCarShowcase from "@/components/HeroCarShowcase";
import InAppWarning from "@/components/InAppWarning";
import Navbar from "@/components/Navbar";
import PortfolioGallery from "@/components/PortfolioGallery";
import ServicesShowcase from "@/components/ServicesShowcase";
import {
  ALL_GALLERY_ITEMS,
  ALL_RIYADH_AREAS,
  GOOGLE_MAPS_LINK,
  GOOGLE_REVIEW_LINK,
  HOME_FAQS,
  IFRAME_SRC,
  PHONE_DISPLAY,
  PHONE_LINK,
  PROCESS_STEPS,
  REVIEWS,
  RIYADH_ZONES,
  SERVICES_DATA,
  SITE_URL,
  WHATSAPP_LINK,
} from "@/lib/siteData";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    url: SITE_URL,
  },
};

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#07090e] text-slate-100 relative overflow-x-clip"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <InAppWarning />
      <Navbar whatsappLink={WHATSAPP_LINK} phoneLink={PHONE_LINK} />
      <FloatingContactDock />

      <main>
        {/* A) HERO SECTION */}
        <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-white/[0.06]">
          <div className="pointer-events-none absolute inset-0 studio-grid opacity-70" />
          <div className="pointer-events-none absolute -top-40 right-1/2 translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-b from-amber-500/15 via-blue-600/10 to-transparent blur-3xl animate-pulse-soft" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-[420px] h-[320px] rounded-full bg-blue-600/10 blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Hero Content */}
              <div className="lg:col-span-7 text-center lg:text-right">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-bold text-slate-200 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    مركز كارستايل بالرياض — حي الغرابي
                  </div>

                  {/* Prominent 2-Year Warranty Hero Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-l from-amber-400/20 to-amber-500/10 border border-amber-400/45 text-xs sm:text-sm font-black text-amber-300 shadow-lg shadow-amber-500/10">
                    <svg
                      width="16"
                      height="16"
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
                    <span>ضمان سنتين على جميع الأعمال</span>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.22] tracking-tight mb-5">
                  تخصيص ورش السيارات بالرياض
                  <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-amber-400 to-blue-400">
                    بجودة فاخرة وضمان سنتين
                  </span>
                </h1>

                <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                  نرتقي بمظهر سيارتك من الداخل والخارج عبر أربع خدمات متخصصة:
                  <strong className="text-white font-bold">
                    {" "}
                    رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك
                    اديشن (Black Edition)
                  </strong>{" "}
                  بإشراف مباشر من محمد الرباحي لخدمة جميع أحياء الرياض بضمان
                  سنتين شامل.
                </p>

                {/* Primary Hero CTAs */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:-translate-y-0.5 transition-all text-center"
                  >
                    احجز موعدك عبر واتساب
                  </a>

                  <a
                    href={PHONE_LINK}
                    className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-blue-600/90 hover:bg-blue-500 border border-blue-400/30 text-white font-extrabold text-base transition-all text-center flex items-center justify-center gap-2"
                  >
                    <span>اتصل الآن</span>
                    <span dir="ltr" className="text-sm font-bold opacity-95">
                      {PHONE_DISPLAY}
                    </span>
                  </a>

                  <a
                    href="#gallery"
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-bold text-base transition-all text-center"
                  >
                    معرض الأعمال
                  </a>
                </div>

                {/* Direct Links to the 4 Standalone Service Pages */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.id}
                      href={service.slug}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 bg-[#0e1422] border border-white/[0.09] hover:border-amber-400/60 hover:text-amber-300 transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-amber-400/80 font-black">
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Hero Interactive Showcase */}
              <div className="lg:col-span-5">
                <HeroCarShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* B) THE 4 CORE SERVICES SECTION WITH DIRECT PAGE LINKS */}
        <ServicesShowcase />

        {/* C) MASSIVE UNIFIED PORTFOLIO GALLERY WITH SERVICE FILTER TABS */}
        <PortfolioGallery
          sectionId="gallery"
          items={ALL_GALLERY_ITEMS}
          badgeText={`أكثر من ${ALL_GALLERY_ITEMS.length} عملاً حقيقياً — تنفيذ: محل كارستايل، حي الغرابي`}
          title="معرض أعمال كارستايل الشامل"
          subtitle="استعرض أحدث أعمالنا المنفذة في محل كارستايل بحي الغرابي، الرياض في رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن — قم بالتصفية حسب الخدمة واضغط على أي صورة للتكبير."
          showFilterTabs
          servicePageLink
        />

        {/* D) RIYADH NEIGHBORHOODS COVERAGE & NATURAL BILINGUAL SEO SECTION */}
        <section
          id="riyadh-coverage"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase mb-3">
                تغطية شاملة لجميع مناطق الرياض • RIYADH FULL COVERAGE
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5">
                نستقبل عملاءنا من جميع أحياء الرياض في مقرنا بحي الغرابي
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-8">
                سواء كنت تبحث عن{" "}
                <Link
                  href="/rubber-matte-spray"
                  className="text-amber-300 hover:underline font-bold"
                >
                  رش مطفي مطاطي (Matte Rubber Spray)
                </Link>
                ، أو{" "}
                <Link
                  href="/rims-painting"
                  className="text-amber-300 hover:underline font-bold"
                >
                  رش جنوط حراري (Alloy Rims Painting)
                </Link>
                ، أو{" "}
                <Link
                  href="/interior-trim-painting"
                  className="text-amber-300 hover:underline font-bold"
                >
                  رش الديكورات الداخلية (Interior Trim Painting)
                </Link>
                ، أو{" "}
                <Link
                  href="/black-edition"
                  className="text-amber-300 hover:underline font-bold"
                >
                  تحويل بلاك اديشن وإلغاء النيكل (Black Edition / Chrome Delete)
                </Link>{" "}
                في الرياض، فإن مركز كارستايل في حي الغرابي هو وجهتك الأولى
                الموثوقة بضمان سنتين.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {RIYADH_ZONES.map((zone) => (
                <div
                  key={zone.region}
                  className="rounded-3xl p-6 bg-[#0f1524] border border-white/[0.08] hover:border-amber-400/35 transition-all"
                >
                  <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400 uppercase mb-1">
                    {zone.enRegion}
                  </p>
                  <h3 className="text-xl font-black text-white mb-3">
                    {zone.region}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {zone.neighborhoods.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-bold text-slate-200"
                      >
                        حي {area}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-7">
                    {zone.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Natural Rich SEO Neighborhoods & Keywords Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-[#0e1422] border border-white/[0.08]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-3 text-right">
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    Car Style Riyadh — خبراء رش وتجميل السيارات في قلب الرياض
                  </h3>
                  <p className="text-sm text-slate-300 leading-8">
                    يستقبل مركز <strong className="text-white">كارستايل</strong>{" "}
                    يومياً ملاك السيارات الفاخرة والرياضية والعائلية من{" "}
                    <strong className="text-amber-300">شمال الرياض</strong>{" "}
                    (الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين) ومن{" "}
                    <strong className="text-amber-300">شرق الرياض</strong>{" "}
                    (الروضة، الرمال، قرطبة، اليرموك) ومن{" "}
                    <strong className="text-amber-300">
                      غرب وجنوب ووسط الرياض
                    </strong>{" "}
                    (ظهرة لبن، السويدي، الشفا، العليا، الصناعية القديمة،
                    والغرابي)، مع التزام كامل بدقة العزل، أصالة المواد، وتسليم
                    السيارة مع <strong className="text-white">ضمان سنتين</strong>
                    .
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-1.5">
                  {ALL_RIYADH_AREAS.slice(0, 12).map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/20 text-[11px] font-bold text-amber-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* E) 2-YEAR WARRANTY, PROCESS & FAQ SECTION */}
        <section
          id="warranty-faq"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            {/* Highlighted 2-Year Warranty Trust Banner */}
            <div className="mb-16 rounded-3xl border border-amber-400/35 bg-gradient-to-l from-amber-400/15 via-[#131a2a] to-[#0f1523] p-7 sm:p-10 shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right">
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
                      ضمان سنتين على جميع الأعمال
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                      في مركز كارستايل نثق بجودة موادنا ودقة تنفيذنا، لذلك نقدم
                      لك ضماناً حقيقياً لمدة سنتين على ثبات اللون وجودة الطلاء
                      ومقاومة الحرارة لجميع خدماتنا الأربع.
                    </p>
                  </div>
                </div>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-full sm:w-auto px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-amber-500/20 transition-all text-center"
                >
                  احجز خدمتك بضمان سنتين
                </a>
              </div>
            </div>

            {/* 4-Step Process */}
            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-blue-400 uppercase mb-3">
                منهجية التنفيذ
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
                كيف ننفّذ سيارتك في كارستايل؟
              </h3>
              <p className="text-slate-400 text-base leading-relaxed">
                أربع خطوات دقيقة تضمن ثبات الطلاء، نظافة العزل، ولمسة نهائية
                تليق بسيارتك.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-3xl p-6 sm:p-7 bg-[#0f1524] border border-white/[0.07] hover:border-amber-400/35 transition-all duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-blue-500/10 border border-amber-400/25 flex items-center justify-center text-amber-300 font-black text-base mb-5">
                      {item.step}
                    </div>
                    <h4 className="text-lg font-extrabold text-white mb-3">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-7">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-3">
                  الأسئلة الشائعة — FAQ
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
                  إجابات على أكثر استفسارات عملائنا في الرياض
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  كل ما تحتاج معرفته عن ضمان السنتين، الرش المطفي المطاطي، رش
                  الجنوط، الديكورات الداخلية، وبلاك إديشن.
                </p>
              </div>
              <FAQAccordion items={HOME_FAQS} />
            </div>
          </div>
        </section>

        {/* CUSTOMER REVIEWS SECTION */}
        <section
          id="reviews"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-3">
                  ثقة عملائنا في الرياض
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white">
                  تقييمات عملاء كارستايل
                </h2>
              </div>

              <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#0e1422] border border-white/10">
                <div
                  className="flex items-center gap-1 text-amber-400"
                  aria-label="تقييم 4.9 من 5"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-white">4.9 من 5 نجوم</p>
                  <p className="text-xs text-slate-400">
                    بناءً على +87 تقييماً على Google
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="flex flex-col justify-between rounded-3xl p-7 sm:p-8 bg-[#0d121e] border border-white/[0.08] hover:border-amber-400/35 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-black">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-extrabold text-white">
                            {review.name}
                          </h3>
                          <span className="text-xs text-emerald-400 font-semibold">
                            {review.tag}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-300 text-base leading-8">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-base shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 transition-all text-center"
              >
                شاركنا تقييمك على خرائط قوقل
              </a>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-white font-bold text-base transition-all text-center"
              >
                مشاهدة جميع التقييمات
              </a>
            </div>
          </div>
        </section>

        {/* LOCATION, HOURS & APPROVED DIRECT CONTACT SECTION */}
        <section
          id="location"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-400 uppercase mb-3">
                زيارتك تسعدنا
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                موقعنا وأوقات العمل
              </h2>
              <p className="text-slate-400 text-base">
                الرياض — حي الغرابي | جاهزون لاستقبال سيارتك وتنفيذ طلبك بضمان
                سنتين.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Info Card */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl p-7 sm:p-8 bg-[#0e1422] border border-white/[0.08]">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                      ساعات العمل
                    </h3>
                    <div className="space-y-3 text-sm sm:text-base">
                      <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-slate-400 font-semibold">
                          السبت – الخميس
                        </span>
                        <span className="text-white font-bold">
                          9:00 ص – 11:00 م
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-slate-400 font-semibold">
                          الجمعة
                        </span>
                        <span className="text-white font-bold">
                          2:00 م – 11:00 م
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/[0.08] pt-6">
                    <h3 className="text-lg font-black text-white mb-4">
                      قنوات التواصل المباشر
                    </h3>
                    <div className="space-y-3">
                      <a
                        href={PHONE_LINK}
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                      >
                        <span className="text-sm text-slate-300 font-bold">
                          رقم الهاتف المباشر
                        </span>
                        <span
                          className="text-sm font-black text-amber-300"
                          dir="ltr"
                        >
                          {PHONE_DISPLAY}
                        </span>
                      </a>

                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/25 transition-colors"
                      >
                        <span className="text-sm text-emerald-200 font-bold">
                          حجز واستفسار عبر واتساب
                        </span>
                        <span className="text-xs font-extrabold text-emerald-300">
                          محادثة فورية ↗
                        </span>
                      </a>

                      <a
                        href={GOOGLE_MAPS_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                      >
                        <span className="text-sm text-slate-300 font-bold">
                          موقع المركز على خرائط Google
                        </span>
                        <span className="text-xs font-extrabold text-amber-300">
                          عرض الاتجاهات ↗
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="lg:col-span-7 relative min-h-[380px] rounded-3xl overflow-hidden border border-white/[0.09] bg-[#0e1422] shadow-2xl">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 z-10 bg-[#07090e]/90 hover:bg-amber-400 text-white hover:text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl shadow-lg transition-all border border-white/15"
                >
                  الفتح في خرائط Google ↗
                </a>

                <iframe
                  title="موقع مركز كارستايل الرياض الغرابي"
                  src={IFRAME_SRC}
                  className="w-full h-full min-h-[380px] border-0 opacity-95"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
