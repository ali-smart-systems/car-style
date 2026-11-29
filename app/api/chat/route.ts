import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { message }: { message?: string } = await req.json();

    if (!message || !message.trim()) {
      return NextResponse.json({
        reply:
          "يا هلا بك يا غالي في كارستايل! اسألني عن خدماتنا الأربع (رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، أو رش بلاك اديشن) بضمان سنتين وأبشر بسعدك.",
      });
    }

    const apiKey =
      process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        reply:
          "يا هلا بك في مركز كارستايل بالرياض! نقدم خدمات: رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن بضمان سنتين على جميع الأعمال. تواصل معنا مباشرة عبر الواتساب أو الاتصال وسنخدمك فوراً.",
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const systemPrompt = `أنت المساعد الذكي لمركز "كارستايل" (Car Style) بالرياض (حي الغرابي)، بإدارة محمد الرباحي.
تقتصر خدمات المركز حصرياً على هذه الخدمات الأربع فقط:
1. رش مطفي مطاطي
2. رش جنوط
3. رش الديكورات الداخلية
4. رش بلاك اديشن (Black Edition)

ميزة أساسية: نقدم ضمان سنتين على جميع الأعمال.

قواعد الرد الصارمة:
1. أجب باختصار شديد جداً (سطر أو سطرين).
2. استخدم لهجة سعودية مهنية وودودة ومرحبة بالعملاء (يا هلا والله، أبشر من عيوني، حياك الله، غالي والطلب رخيص).
3. لا تذكر أو تعرض أي خدمة خارج الخدمات الأربع المذكورة أعلاه أبداً، وإذا سأل العميل عن خدمة غير موجودة اعتذر بلطف ووضّح أن تخصصنا يقتصر على الخدمات الأربع مع ضمان سنتين.
4. لا تذكر تفاصيل تقنية أو فوترة أبداً، ووجّه العميل عند الحاجة للتواصل عبر الواتساب أو زيارة المركز في الرياض حي الغرابي.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: `${systemPrompt}\n\nالعميل يقول: ${message}` }] },
          ],
        }),
        signal: controller.signal,
      }
    );

    clearTimeout(timeout);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error Status:", response.status, "Details:", errorText);
      throw new Error(`Gemini API Error: ${response.status}`);
    }

    const data: {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    } = await response.json();

    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "يا هلا بك في كارستايل، جميع أعمالنا بضمان سنتين! شرفنا بالزيارة أو تواصل معنا عبر الواتساب وأبشر بسعدك.";

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Catch Block:", message);
    return NextResponse.json({
      reply:
        "يا هلا بك يا غالي، حالياً لدينا ضغط رسايل في مركز كارستايل، يسعدنا تواصلك معنا عبر الواتساب أو تشريفنا بالزيارة وأبشر بسعدك!",
    });
  }
}
