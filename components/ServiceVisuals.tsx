"use client";

import Image from "next/image";
import { getServiceById, type ServiceId } from "@/lib/siteData";

export function ServiceFinishVisual({ id }: { id: ServiceId }) {
  const service = getServiceById(id);

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#0a0e17] border-b border-white/[0.08]">
      <Image
        src={service.heroImage}
        alt={service.heroAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Studio vignette for crisp badge contrast and seamless blend into dark card */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d121e] via-transparent to-black/40" />

      {/* Technical Finish Label */}
      <span
        className={`absolute bottom-3 left-3.5 z-10 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-[0.16em] uppercase ${service.captionColor}`}
      >
        {service.captionCode}
      </span>
    </div>
  );
}
