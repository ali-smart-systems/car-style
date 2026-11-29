import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import CarStyleChat from "@/components/CarStyleChat";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090e",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://carstyle-sa.com"),

  title: {
    default: "كارستايل | رش مطفي، رش مطاطي، رش جنوط، رش وكالة ورش لمعة بالرياض",
    template: "%s | كارستايل",
  },

  description:
    "مركز كارستايل بالرياض متخصص في رش السيارات بأعلى معايير الدقة: الرش المطفي، الرش المطاطي، رش الجنوط، رش وكالة، ورش لمعة بإشراف محمد الرباحي.",

  keywords: [
    "كارستايل",
    "كارستايل الرياض",
    "رش سيارات الرياض",
    "الرش المطفي",
    "الرش المطاطي",
    "رش الجنوط",
    "رش وكالة",
    "رش لمعة",
    "رش فرن بالرياض",
    "تغيير لون السيارة",
    "محمد الرباحي",
    "محل رش سيارات بالرياض",
    "أفضل مركز رش سيارات بالرياض",
    "الغرابي الرياض",
  ],

  authors: [{ name: "Ali Saleh" }],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title: "كارستايل | المتخصص الأول في رش السيارات بالرياض",
    description:
      "خدمات متخصصة في الرش المطفي، الرش المطاطي، رش الجنوط، رش وكالة، ورش لمعة بأعلى جودة في الرياض.",
    url: "https://carstyle-sa.com",
    siteName: "كارستايل",
    locale: "ar_SA",
    type: "website",
  },

  verification: {
    google: "yGsEhpBU4tOj2oVtJ4Qnz2ynWA2d_982wdf3rsaG7Kc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07090e] text-slate-100 font-sans selection:bg-amber-400/30 selection:text-amber-100">
        {children}

        <CarStyleChat />

        <GoogleAnalytics gaId="G-JJSX2X23M4" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoBodyShop",
              name: "كارستايل - Car Style",
              description:
                "مركز متخصص في الرش المطفي، الرش المطاطي، رش الجنوط، رش وكالة، ورش لمعة للسيارات في الرياض.",
              url: "https://carstyle-sa.com",
              telephone: "+966553368215",
              address: {
                "@type": "PostalAddress",
                addressLocality: "الرياض",
                addressCountry: "SA",
              },
              areaServed: "الرياض",
              sameAs: [
                "https://maps.app.goo.gl/HhcEkCwA2h9sih2m7",
                "https://www.tiktok.com/@user1853168014566",
                "https://g.page/r/Cd_j_pTnHdnuEBI/review",
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "87",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
