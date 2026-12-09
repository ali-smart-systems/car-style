import Link from "next/link";
import {
  ALL_RIYADH_AREAS,
  GOOGLE_MAPS_LINK,
  GOOGLE_REVIEW_LINK,
  PHONE_LINK,
  PHONE_LOCAL,
  SERVICES_DATA,
  WHATSAPP_LINK,
} from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05070b] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block mb-3">
              <p className="text-xl font-black text-white mb-0.5">كارستايل</p>
              <p className="text-[11px] font-bold tracking-[0.24em] text-amber-400 uppercase">
                CAR STYLE RIYADH
              </p>
            </Link>
            <p className="text-sm text-slate-400 leading-7 max-w-sm">
              مركز متخصص في رش وتخصيص السيارات بالرياض (حي الغرابي) بإشراف محمد
              الرباحي — جميع خدماتنا مشمولة بضمان سنتين على جودة الطلاء وثبات
              اللون.
            </p>
          </div>

          {/* 4 Services Column */}
          <div>
            <h4 className="text-sm font-black text-white mb-4">
              الخدمات المتخصصة
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.slug}
                    className="hover:text-amber-300 transition-colors flex items-center gap-2"
                  >
                    <span className="text-[11px] font-black text-amber-400/70">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-black text-white mb-4">أقسام الموقع</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-amber-300 transition-colors">
                  الصفحة الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="hover:text-amber-300 transition-colors"
                >
                  معرض الأعمال الشامل
                </Link>
              </li>
              <li>
                <Link
                  href="/#riyadh-coverage"
                  className="hover:text-amber-300 transition-colors"
                >
                  تغطية أحياء الرياض
                </Link>
              </li>
              <li>
                <Link
                  href="/#warranty-faq"
                  className="hover:text-amber-300 transition-colors"
                >
                  ضمان السنتين والأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Approved Contact Channels */}
          <div>
            <h4 className="text-sm font-black text-white mb-4">
              التواصل والموقع
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors"
                >
                  واتساب للحجز والاستفسار الفوري
                </a>
              </li>
              <li>
                <a
                  href={PHONE_LINK}
                  className="hover:text-amber-300 transition-colors"
                >
                  الاتصال المباشر: {PHONE_LOCAL}
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  موقعنا على خرائط Google (حي الغرابي)
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  تقييمات عملائنا على Google (4.9 ★)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Riyadh Coverage SEO Bar */}
        <div className="py-5 border-b border-white/[0.06] text-xs text-slate-500 leading-relaxed">
          <strong className="text-slate-400 font-bold ml-1.5">
            نخدم جميع مناطق وأحياء الرياض:
          </strong>
          {ALL_RIYADH_AREAS.join(" • ")}
        </div>

        <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-slate-500 text-xs sm:text-sm pb-24 sm:pb-0">
          <p>© 2026 كارستايل (www.carstyle-sa.com) - جميع الحقوق محفوظة</p>
          <p>تطوير: علي صالح</p>
        </div>
      </div>
    </footer>
  );
}
