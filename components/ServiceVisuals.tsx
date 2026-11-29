"use client";

import Image from "next/image";
import type { ServiceId } from "./ServicesShowcase";

interface ServicePhotoMeta {
  src: string;
  alt: string;
  caption: string;
  captionColor: string;
  objectPosition?: string;
}

const SERVICE_PHOTOS: Record<ServiceId, ServicePhotoMeta> = {
  matte: {
    src: "/images/services/matte.jpg",
    alt: "الرش المطفي - سيارة رياضية بطلاء أسود فحمي مطفي داخل استوديو كارستايل بالرياض",
    caption: "STEALTH MATTE FINISH",
    captionColor: "text-slate-200/90",
  },
  rubber: {
    src: "/images/services/rubber.jpg",
    alt: "الرش المطاطي - سيارة حديثة بطلاء مطاطي قابل للإزالة لحماية الهيكل في كارستايل",
    caption: "PEELABLE RUBBER COAT",
    captionColor: "text-emerald-200/90",
  },
  rims: {
    src: "/images/services/rims.jpg",
    alt: "رش الجنوط - جنط رياضي متعدد الأضلاع بطلاء معدني ومكابح حمراء احترافية",
    caption: "FORGED ALLOY & CALIPER",
    captionColor: "text-amber-200/90",
  },
  oem: {
    src: "/images/services/oem.jpg",
    alt: "رش وكالة - سيارة فاخرة بطلاء مصنعي متجانس ونقي بانعكاسات طبيعية",
    caption: "OEM FACTORY MATCH",
    captionColor: "text-blue-200/90",
  },
  gloss: {
    src: "/images/services/gloss.jpg",
    alt: "رش لمعة - سيارة فاخرة بطلاء شديد اللمعان بريق مرآتي فائق",
    caption: "MIRROR HIGH-GLOSS COAT",
    captionColor: "text-cyan-200/90",
  },
};

export function ServiceFinishVisual({ id }: { id: ServiceId }) {
  const photo = SERVICE_PHOTOS[id];

  return (
    <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#0a0e17] border-b border-white/[0.08]">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle top & bottom studio vignette for crisp badge readability & seamless blend into card body */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d121e] via-transparent to-black/35" />

      {/* Subtle specular sheen sweep on High-Gloss card */}
      {id === "gloss" && (
        <div className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-sheen" />
      )}

      {/* Technical Finish Label */}
      <span
        className={`absolute bottom-3 left-3.5 z-10 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-[0.16em] uppercase ${photo.captionColor}`}
      >
        {photo.caption}
      </span>
    </div>
  );
}
