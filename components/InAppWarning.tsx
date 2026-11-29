"use client";

import { useSyncExternalStore } from "react";

interface WindowWithOpera extends Window {
  opera?: string;
}

const emptySubscribe = () => () => {};

function getClientIsInAppBrowser(): boolean {
  const win = window as WindowWithOpera;
  const ua = navigator.userAgent || navigator.vendor || win.opera || "";
  return /(TikTok|Bytedance|Instagram|FBAN|FBAV|Snapchat|Twitter)/i.test(ua);
}

function getServerSnapshot(): boolean {
  return false;
}

export default function InAppWarning() {
  const isInAppBrowser = useSyncExternalStore(
    emptySubscribe,
    getClientIsInAppBrowser,
    getServerSnapshot
  );

  if (!isInAppBrowser) return null;

  return (
    <div className="bg-amber-500 text-slate-950 text-center py-2.5 px-4 text-xs sm:text-sm font-bold sticky top-0 z-50 shadow-lg border-b border-amber-300/60 flex flex-col items-center justify-center">
      <span>
        تنبيه: لتعمل أزرار الواتساب والاتصال بسلاسة، اضغط على{" "}
        <strong className="bg-black/15 px-1.5 py-0.5 rounded">الثلاث نقاط ⠇</strong> بالأعلى واختر{" "}
        <strong className="bg-black/15 px-1.5 py-0.5 rounded">فتح في المتصفح</strong>
      </span>
    </div>
  );
}
