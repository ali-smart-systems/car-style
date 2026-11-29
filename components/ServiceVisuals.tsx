"use client";

import Image from "next/image";
import type { ServiceId } from "./ServicesShowcase";

interface ServicePhotoMeta {
  src: string;
  alt: string;
  caption: string;
  captionColor: string;
}

const SERVICE_PHOTOS: Record<ServiceId, ServicePhotoMeta> = {
  "matte-rubber": {
    src: "/images/services/matte-rubber.jpg",
    alt: "رش مطفي مطاطي - سيارة رياضية بطلاء أسود مطفي مطاطي قابل للإزالة في مركز كارستايل",
    caption: "MATTE RUBBER COAT",
    captionColor: "text-emerald-200/90",
  },
  rims: {
    src: "/images/services/rims.jpg",
    alt: "رش جنوط - جنط رياضي متعدد الأضلاع بطلاء حراري احترافي ومكابح حمراء",
    caption: "ALLOY RIMS FINISH",
    captionColor: "text-amber-200/90",
  },
  interior: {
    src: "/images/services/interior.jpg",
    alt: "رش الديكورات الداخلية - تجديد وطلاء ديكورات المقصورة والكونسول باحترافية عالية",
    caption: "INTERIOR TRIM PAINT",
    captionColor: "text-blue-200/90",
  },
  "black-edition": {
    src: "/images/services/black-edition.jpg",
    alt: "رش بلاك اديشن (Black Edition) - تحويل الشبك والنيكل والإطارات والملحقات إلى الأسود الفاخر",
    caption: "BLACK EDITION PACKAGE",
    captionColor: "text-slate-100/90",
  },
};

export function ServiceFinishVisual({ id }: { id: ServiceId }) {
  const photo = SERVICE_PHOTOS[id];

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#0a0e17] border-b border-white/[0.08]">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Studio vignette for crisp badge contrast and seamless blend into dark card */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d121e] via-transparent to-black/40" />

      {/* Technical Finish Label */}
      <span
        className={`absolute bottom-3 left-3.5 z-10 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-[0.16em] uppercase ${photo.captionColor}`}
      >
        {photo.caption}
      </span>
    </div>
  );
}
