"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

const QUICK_PROMPTS = [
  "تفاصيل رش مطفي مطاطي",
  "كم سعر رش الجنوط؟",
  "استفسار عن رش الديكورات الداخلية",
  "تفاصيل رش بلاك اديشن والضمان",
];

export default function CarStyleChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "يا هلا بك يا غالي في مركز كارستايل بالرياض! أنا مساعدك الذكي، نقدم حصرياً: رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن (Black Edition) — وجميع أعمالنا بضمان سنتين. كيف أقدر أخدمك اليوم؟",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data: { reply?: string } = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text:
            data.reply ||
            "يا هلا بك يا غالي في كارستايل، جميع أعمالنا بضمان سنتين! شرفنا بالزيارة أو تواصل معنا عبر الواتساب وأبشر بسعدك.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "أبشر بسعدك يا غالي، حالياً عندي ضغط رسايل، شرفنا بالزيارة أو تواصل معنا مباشرة عبر الواتساب أو الاتصال!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Positioned cleanly in the independent Bottom-Left corner (z-50) so it NEVER overlaps the Bottom-Right contact dock (z-40) */
    <div
      className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-50 font-sans"
      dir="rtl"
    >
      {/* Chat Drawer Panel — opens upward anchored to left-0 */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="المساعد الذكي لمركز كارستايل"
          className="absolute bottom-16 left-0 w-[calc(100vw-2rem)] sm:w-[370px] max-w-[380px] h-[470px] max-h-[calc(100vh-7rem)] bg-[#0b101b] border border-white/15 rounded-3xl shadow-2xl shadow-black/70 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-l from-[#141c2e] to-[#0f1624] px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 8V4H8" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                  <path d="M2 14h2" />
                  <path d="M20 14h2" />
                  <path d="M15 13v2" />
                  <path d="M9 13v2" />
                </svg>
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#141c2e]" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-sm leading-tight">
                  مساعد كارستايل الذكي
                </h3>
                <p className="text-[11px] text-amber-300 font-semibold">
                  ضمان سنتين على جميع الأعمال
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="إغلاق المحادثة"
              className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col bg-[#080c14]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-amber-400 text-slate-950 font-bold self-start rounded-tr-sm"
                    : "bg-[#131b2c] text-slate-100 border border-white/[0.07] self-end rounded-tl-sm"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-amber-400/15 text-slate-300 hover:text-amber-300 border border-white/10 hover:border-amber-400/35 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="bg-[#131b2c] text-amber-300/90 border border-white/[0.07] text-xs font-semibold px-3.5 py-2.5 rounded-2xl self-end rounded-tl-sm animate-pulse">
                جاري كتابة الرد...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#0f1624] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="اسأل عن مطفي مطاطي، جنوط، ديكورات، أو بلاك اديشن..."
              className="flex-1 bg-[#070a12] text-white placeholder:text-slate-500 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-amber-400/70"
            />
            <button
              type="button"
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="bg-amber-400 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
            >
              إرسال
            </button>
          </div>
        </div>
      )}

      {/* Independent Floating AI Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "إغلاق المساعد الذكي" : "فتح المساعد الذكي"}
        aria-expanded={isOpen}
        className="h-13 sm:h-14 px-4 sm:px-5 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/25 border border-amber-200/60 flex items-center justify-center gap-2.5 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
      >
        {isOpen ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
            <span>إغلاق</span>
          </>
        ) : (
          <>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 8V4H8" />
              <rect width="16" height="12" x="4" y="8" rx="2" />
              <path d="M2 14h2" />
              <path d="M20 14h2" />
              <path d="M15 13v2" />
              <path d="M9 13v2" />
            </svg>
            <span>المساعد الذكي</span>
          </>
        )}
      </button>
    </div>
  );
}
