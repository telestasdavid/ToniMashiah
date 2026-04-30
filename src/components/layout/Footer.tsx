import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-cocoa/10 bg-cocoa text-cream">
      <div className="container-wide grid gap-8 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">
            {locale === "he" ? "מפלצת העוגיות" : "Cookie Monster"}
          </p>
          <p className="mt-2 text-sm opacity-80">{t(locale, "site.tagline")}</p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider opacity-70">
            {t(locale, "nav.categories")}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={`/${locale}/category/course/cookies`}>{locale === "he" ? "עוגיות" : "Cookies"}</Link></li>
            <li><Link href={`/${locale}/category/course/cakes`}>{locale === "he" ? "עוגות" : "Cakes"}</Link></li>
            <li><Link href={`/${locale}/category/course/breads`}>{locale === "he" ? "לחמים" : "Breads"}</Link></li>
            <li><Link href={`/${locale}/category/occasion/shabbat`}>{locale === "he" ? "שבת" : "Shabbat"}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider opacity-70">
            {locale === "he" ? "המפלצת" : "Cookie Monster"}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={`/${locale}/about`}>{t(locale, "nav.about")}</Link></li>
            <li><Link href={`/${locale}/shop`}>{t(locale, "nav.shop")}</Link></li>
            <li><Link href={`/${locale}/contact`}>{t(locale, "footer.contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider opacity-70">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={`/${locale}/privacy`}>{t(locale, "footer.privacy")}</Link></li>
            <li><Link href={`/${locale}/terms`}>{t(locale, "footer.terms")}</Link></li>
            <li><Link href={`/${locale}/disclosure`}>{t(locale, "footer.disclosure")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-wide flex flex-col items-center justify-between gap-2 py-4 text-xs opacity-70 sm:flex-row">
          <p>© {year} Toni Mashiah. {t(locale, "footer.rights")}.</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/cookie_monster_toni_mashiah/" target="_blank" rel="noopener noreferrer me">Instagram</a>
            <a href="https://www.youtube.com/@--ToniMashiah" target="_blank" rel="noopener noreferrer me">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
