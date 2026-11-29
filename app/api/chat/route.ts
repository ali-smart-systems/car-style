import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { message }: { message?: string } = await req.json();

    if (!message || !message.trim()) {
      return NextResponse.json({
        reply: "يا هلا بك يا غالي، اكتب سؤالك عن خدمات الرش وأبشر بسعدك!",
      });
    }

    const apiKey =
      process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        reply:
          "يا هلا بك في مركز كارستايل لرش السيارات بالرياض، يمكنك التواصل معنا مباشرة عبر الواتساب أو الاتصال وسنخدمك فوراً.",
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const systemPrompt = `أنت المساعد الذكي لمركز "كارستايل" (Car Style) المتخصص في رش السيارات بالرياض (حي الغرابي)، بإدارة محمد الرباحي.
خدماتنا الخمس الأساسية هي فقط:
1. الرش المطفي
2. الرش المطاطي
3. رش الجنوط
4. رش وكالة
5. رش لمعة

قواعد الرد:
1. أجب باختصار شديد جداً (سطر أو سطرين).
2. استخدم لهجة سعودية مهنية وودودة ومرحبة بالعملاء (يا هلا والله، أبشر من عيوني، حياك الله، غالي والطلب رخيص).
3. أجب على استفسار العميل مباشرة حول خدمات الرش الخمس دون مقدمات طويلة.
4. لا تذكر تفاصيل الفوترة أو الأمور التقنية أبداً، ووجّه العميل عند الحاجة للتواصل عبر الواتساب أو زيارة المركز بالرياض.`;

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
      "يا هلا بك في كارستايل، شرفنا بالزيارة أو تواصل معنا مباشرة وأبشر بسعدك!";

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Catch Block:", message);
    return NextResponse.json({
      reply:
        "يا هلا بك يا غالي، حالياً لدينا ضغط رسايل في مركز كارستايل، يسعدنا تواصلك معنا مباشرة أو تشريفنا بالزيارة وأبشر بسعدك!",
    });
  }
}
