import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { isLocale, type Locale } from "@/i18n/config";
import { sampleRecipes } from "@/lib/fixtures";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const author = sampleRecipes[0]?.author;
  if (!author) notFound();

  return (
    <div className="container-prose pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa md:text-5xl">
        {locale === "he" ? "עליי" : "About"}
      </h1>
      <div className="prose-recipe mt-6">
        <PortableText
          value={
            (author.bio[locale] ?? author.bio.he ?? []) as Parameters<
              typeof PortableText
            >[0]["value"]
          }
        />
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold text-cocoa">
        {locale === "he" ? "איך אני בודקת מתכון" : "How I test a recipe"}
      </h2>
      <ul className="prose-recipe mt-3 list-disc space-y-1 ps-6">
        <li>
          {locale === "he"
            ? "כל מתכון נבדק לפחות 3 פעמים, גם בתנור ביתי וגם בתנור עבודה."
            : "Every recipe is tested at least 3 times, in a home oven and a working oven."}
        </li>
        <li>
          {locale === "he"
            ? "אני מציינת איפה נכשלתי כדי שלא תיכשלו אתם."
            : "I document the failures so you don't repeat them."}
        </li>
        <li>
          {locale === "he"
            ? "כשרות, סוג שמן, סוג ביצים — הכל מצוין במפורש."
            : "Kashrut, oil type, egg size — explicitly noted."}
        </li>
      </ul>

      <h2 className="mt-12 font-display text-2xl font-bold text-cocoa">
        {locale === "he" ? "איפה למצוא אותי" : "Find me"}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-cocoa">
        {author.socials?.youtube ? (
          <li>
            <a className="rounded-full bg-cocoa/5 px-4 py-2 hover:bg-cocoa/10" href={author.socials.youtube} target="_blank" rel="noopener noreferrer me">
              YouTube
            </a>
          </li>
        ) : null}
        {author.socials?.instagram ? (
          <li>
            <a className="rounded-full bg-cocoa/5 px-4 py-2 hover:bg-cocoa/10" href={author.socials.instagram} target="_blank" rel="noopener noreferrer me">
              Instagram
            </a>
          </li>
        ) : null}
        <li>
          <a className="rounded-full bg-cocoa/5 px-4 py-2 hover:bg-cocoa/10" href="https://cookiemonstertonimashiah.blogspot.com/" target="_blank" rel="noopener noreferrer">
            {locale === "he" ? "הבלוג הישן" : "Original blog"}
          </a>
        </li>
      </ul>

      <div className="mt-12">
        <NewsletterForm locale={locale} />
      </div>

      <p className="mt-8 text-xs text-cocoa-soft">
        <Link href={`/${locale}/disclosure`} className="underline">
          {locale === "he" ? "גילוי נאות" : "Affiliate disclosure"}
        </Link>
      </p>

      {/* Hidden author photo placeholder for layout when CMS is wired */}
      <div className="sr-only">
        <Image src="/og-default.png" alt="" width={1} height={1} />
      </div>
    </div>
  );
}
