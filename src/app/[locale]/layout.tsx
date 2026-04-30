import "../globals.css";
import type { Metadata, Viewport } from "next";
import { Heebo, Inter, Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { dirFor, isLocale, locales, type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPersonJsonLd, buildWebsiteJsonLd } from "@/lib/schema/recipe";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FBF6EE",
  width: "device-width",
  initialScale: 1,
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const isHe = locale === "he";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  const title = isHe
    ? "מפלצת העוגיות — טוני משיח"
    : "Cookie Monster — Toni Mashiah";
  const description = t(locale, "site.tagline");
  return {
    title: { default: title, template: `%s · ${title}` },
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        he: `${siteUrl}/he`,
        en: `${siteUrl}/en`,
        "x-default": `${siteUrl}/he`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: title,
      locale: isHe ? "he_IL" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dir = dirFor(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";

  return (
    <html
      lang={locale === "he" ? "he-IL" : "en-US"}
      dir={dir}
      className={`${heebo.variable} ${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main" className="skip-link">
          {t(locale, "nav.skipToContent")}
        </a>
        <Header locale={locale as Locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale as Locale} />
        <JsonLd data={buildWebsiteJsonLd(siteUrl, locale as Locale)} />
        <JsonLd data={buildPersonJsonLd(siteUrl, locale as Locale)} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
