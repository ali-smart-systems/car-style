import HeroCarShowcase from "@/components/HeroCarShowcase";
import InAppWarning from "@/components/InAppWarning";
import Navbar from "@/components/Navbar";
import ServicesShowcase from "@/components/ServicesShowcase";

const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=966553368215";
const TIKTOK_LINK =
  "https://www.tiktok.com/@user1853168014566?_r=1&_t=ZS-95yMEdWkJAj";
const PHONE_LINK = "tel:+966553368215";
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/HhcEkCwA2h9sih2m7";
const GOOGLE_REVIEW_LINK = "https://g.page/r/Cd_j_pTnHdnuEBI/review";
const IFRAME_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.5977931323385!2d46.7231454!3d24.6461011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f05fd9b95f087%3A0xeed91de794fee3df!2z2YPYp9ix2LPYqtmK2KfZhCAtIOCdirix2LQg2KfZhNiz2YrYp6Future2KfYqiDYp9mE2Ybad9ix2KfYqNmK2Iwg2KfZhNix2YrYp6IdIDEyNjQ0!5e0!3m2!1sar!2ssa!4v1715880000000!5m2!1sar!2ssa";

const QUICK_SERVICE_LINKS = [
  { id: "service-matte-rubber", label: "رش مطفي مطاطي" },
  { id: "service-rims", label: "رش جنوط" },
  { id: "service-interior", label: "رش الديكورات الداخلية" },
  { id: "service-black-edition", label: "رش بلاك اديشن (Black Edition)" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "المعاينة واختيار الخدمة واللون",
    desc: "فحص السيارة وتحديد التفاصيل الدقيقة سواء لرش مطفي مطاطي، رش الجنوط، الديكورات الداخلية، أو تحويل بلاك اديشن.",
  },
  {
    step: "02",
    title: "التجهيز والعزل الاحترافي",
    desc: "فك وتغليف الأجزاء المحيطة وتنظيف وصنفرة السطح بدقة لضمان ثبات الطلاء وسلامة تفاصيل السيارة.",
  },
  {
    step: "03",
    title: "التطبيق بطبقات متوازنة",
    desc: "رش احترافي بمواد عالية الجودة مقاومة للشمس والحرارة للحصول على تغطية متجانسة وملمس فاخر.",
  },
  {
    step: "04",
    title: "الفحص النهائي وضمان السنتين",
    desc: "مراجعة شاملة تحت إضاءة الفحص وتسليم سيارتك مع ضمان حقيقي لمدة سنتين على جميع الأعمال.",
  },
];

const REVIEWS = [
  {
    name: "دهانات ديكورات ترميم",
    text: "شغل ممتاز ودقة عالية في الرش والالتزام بالوقت، أنصح بالتعامل معهم.",
    tag: "تقييم موثق من خرائط قوقل",
  },
  {
    name: "علي أبو ماجد",
    text: "ماشاءالله تبارك الله، تعامل راقٍ وجودة رش نظيفة ومرتبة جداً.",
    tag: "تقييم موثق من خرائط قوقل",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#07090e] text-slate-100 relative overflow-x-clip">
      <InAppWarning />
      <Navbar whatsappLink={WHATSAPP_LINK} phoneLink={PHONE_LINK} />

      {/* Floating Quick-Contact Dock — Bottom Right (Strictly separated from AI Chatbot on Bottom Left) */}
      <aside
        aria-label="روابط التواصل السريع"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2.5"
      >
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="تواصل عبر واتساب"
          aria-label="تواصل عبر واتساب"
          className="w-12 h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:scale-105 transition-all flex items-center justify-center border border-emerald-300/40"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>

        <a
          href={PHONE_LINK}
          title="اتصل بنا"
          aria-label="اتصل بنا"
          className="w-12 h-12 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 hover:scale-105 transition-all flex items-center justify-center border border-blue-400/30"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>

        <a
          href={GOOGLE_MAPS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="موقعنا على خرائط Google"
          aria-label="موقعنا على خرائط Google"
          className="w-12 h-12 rounded-2xl bg-[#131a29]/95 hover:bg-rose-500 text-slate-200 hover:text-white shadow-lg hover:scale-105 transition-all flex items-center justify-center border border-white/15"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </a>

        <a
          href={TIKTOK_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="حسابنا في تيك توك"
          aria-label="حسابنا في تيك توك"
          className="w-12 h-12 rounded-2xl bg-[#131a29]/95 hover:bg-slate-800 text-slate-200 hover:text-white shadow-lg hover:scale-105 transition-all flex items-center justify-center border border-white/15"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
          </svg>
        </a>
      </aside>

      <main>
        {/* HERO SECTION */}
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
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>ضمان سنتين على جميع الأعمال</span>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.22] tracking-tight mb-5">
                  تخصيص ورش السيارات
                  <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-amber-400 to-blue-400">
                    بجودة فاخرة وضمان سنتين
                  </span>
                </h1>

                <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                  نرتقي بمظهر سيارتك من الداخل والخارج عبر أربع خدمات متخصصة:
                  <strong className="text-white font-bold">
                    {" "}
                    رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن (Black Edition)
                  </strong>{" "}
                  بإشراف مباشر من محمد الرباحي وبضمان سنتين على جميع الأعمال.
                </p>

                {/* Primary Hero CTAs */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-10">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:-translate-y-0.5 transition-all text-center"
                  >
                    احجز موعدك عبر واتساب
                  </a>

                  <a
                    href="#services"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-bold text-base transition-all text-center"
                  >
                    استعرض الخدمات الأربع
                  </a>

                  <a
                    href={PHONE_LINK}
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl text-slate-300 hover:text-white hover:bg-white/[0.04] font-bold text-base transition-all text-center"
                  >
                    اتصل الآن
                  </a>
                </div>

                {/* Quick Jump Chips for the 4 Core Services */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  {QUICK_SERVICE_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-300 bg-[#0e1422] border border-white/[0.08] hover:border-amber-400/50 hover:text-amber-300 transition-colors"
                    >
                      {item.label}
                    </a>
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

        {/* THE 4 CORE SERVICES SECTION */}
        <ServicesShowcase whatsappBase={WHATSAPP_LINK} />

        {/* TRUST, 2-YEAR WARRANTY & STUDIO PROCESS SECTION */}
        <section
          id="process"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06] bg-[#0a0e17]"
        >
          <div className="max-w-7xl mx-auto">
            {/* Highlighted 2-Year Warranty Trust Banner */}
            <div className="mb-16 rounded-3xl border border-amber-400/35 bg-gradient-to-l from-amber-400/15 via-[#131a2a] to-[#0f1523] p-7 sm:p-10 shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right">
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/25">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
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
                      في مركز كارستايل نثق بجودة موادنا ودقة تنفيذنا، لذلك نقدم لك ضماناً حقيقياً لمدة سنتين على ثبات اللون وجودة الطلاء ومقاومة الحرارة لجميع خدماتنا الأربع.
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

            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-blue-400 uppercase mb-3">
                منهجية التنفيذ
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
                كيف ننفّذ سيارتك في كارستايل؟
              </h3>
              <p className="text-slate-400 text-base leading-relaxed">
                أربع خطوات دقيقة تضمن ثبات الطلاء، نظافة العزل، ولمسة نهائية تليق بسيارتك.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>
        </section>

        {/* CUSTOMER REVIEWS SECTION */}
        <section id="reviews" className="relative py-24 px-4 sm:px-6 lg:px-8">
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
                <div className="flex items-center gap-1 text-amber-400" aria-label="تقييم 4.9 من 5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-white">4.9 من 5 نجوم</p>
                  <p className="text-xs text-slate-400">بناءً على +87 تقييماً على Google</p>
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
                          <svg key={star} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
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

        {/* LOCATION, HOURS & CONTACT SECTION */}
        <section
          id="location"
          className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0a0e17]"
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
                الرياض — حي الغرابي | جاهزون لاستقبال سيارتك وتنفيذ طلبك بضمان سنتين.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Info Card */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl p-7 sm:p-8 bg-[#0e1422] border border-white/[0.08]">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                      ساعات العمل
                    </h3>
                    <div className="space-y-3 text-sm sm:text-base">
                      <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-slate-400 font-semibold">السبت – الخميس</span>
                        <span className="text-white font-bold">9:00 ص – 11:00 م</span>
                      </div>
                      <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-slate-400 font-semibold">الجمعة</span>
                        <span className="text-white font-bold">2:00 م – 11:00 م</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/[0.08] pt-6">
                    <h3 className="text-lg font-black text-white mb-4">قنوات التواصل المباشر</h3>
                    <div className="space-y-3">
                      <a
                        href={PHONE_LINK}
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                      >
                        <span className="text-sm text-slate-300 font-bold">رقم الهاتف المباشر</span>
                        <span className="text-sm font-black text-amber-300" dir="ltr">
                          +966 55 336 8215
                        </span>
                      </a>

                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/25 transition-colors"
                      >
                        <span className="text-sm text-emerald-200 font-bold">حجز واستفسار عبر واتساب</span>
                        <span className="text-xs font-extrabold text-emerald-300">محادثة فورية ↗</span>
                      </a>

                      <a
                        href={TIKTOK_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                      >
                        <span className="text-sm text-slate-300 font-bold">تابع أعمالنا على تيك توك</span>
                        <span className="text-xs font-extrabold text-slate-200">زيارة الحساب ↗</span>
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

      {/* FOOTER */}
      <footer className="relative border-t border-white/[0.08] bg-[#05070b] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/[0.07]">
            <div>
              <p className="text-xl font-black text-white mb-1">كارستايل</p>
              <p className="text-[11px] font-bold tracking-[0.24em] text-amber-400 uppercase mb-4">
                CAR STYLE RIYADH
              </p>
              <p className="text-sm text-slate-400 leading-7 max-w-sm">
                مركز متخصص في رش السيارات بالرياض بإشراف محمد الرباحي — جميع خدماتنا مشمولة بضمان سنتين على العمل والثبات.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-black text-white mb-4">الخدمات الأربع</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {QUICK_SERVICE_LINKS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-amber-300 transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-black text-white mb-4">روابط سريعة</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
                    واتساب للحجز والاستفسار
                  </a>
                </li>
                <li>
                  <a href={PHONE_LINK} className="hover:text-amber-300 transition-colors">
                    الاتصال المباشر: 0553368215
                  </a>
                </li>
                <li>
                  <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
                    موقعنا على خرائط Google
                  </a>
                </li>
                <li>
                  <a href={TIKTOK_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
                    حساب تيك توك الرسمي
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-slate-500 text-xs sm:text-sm pb-12 sm:pb-0">
            <p>© 2026 كارستايل - جميع الحقوق محفوظة</p>
            <p>تطوير: علي صالح</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
