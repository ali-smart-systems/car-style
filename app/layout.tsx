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
    default:
      "كارستايل | رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية ورش بلاك اديشن بالرياض — ضمان سنتين",
    template: "%s | كارستايل",
  },

  description:
    "مركز كارستايل بالرياض متخصص في رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن (Black Edition) بضمان سنتين على جميع الأعمال بإشراف محمد الرباحي.",

  keywords: [
    "كارستايل",
    "كارستايل الرياض",
    "رش سيارات الرياض",
    "رش مطفي مطاطي الرياض",
    "رش جنوط الرياض",
    "رش الديكورات الداخلية الرياض",
    "رش بلاك اديشن الرياض",
    "Black Edition الرياض",
    "ضمان سنتين رش سيارات",
    "محمد الرباحي",
    "الغرابي الرياض",
    "شمال الرياض",
    "شرق الرياض",
    "غرب الرياض",
    "جنوب الرياض",
    "وسط الرياض",
    "الياسمين",
    "النرجس",
    "الملقا",
    "العقيق",
    "الصحافة",
    "حطين",
    "الروضة",
    "الرمال",
    "قرطبة",
    "اليرموك",
    "ظهرة لبن",
    "السويدي",
    "الشفا",
    "العليا",
    "الصناعية القديمة",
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
    title: "كارستايل | متخصصون في رش السيارات بالرياض بضمان سنتين",
    description:
      "رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن (Black Edition) مع ضمان سنتين على جميع الأعمال في الرياض.",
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
                "مركز متخصص في رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن (Black Edition) بالرياض مع ضمان سنتين على جميع الأعمال.",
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
