import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  return (
    <div className="container-prose pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa">
        {locale === "he" ? "צרו קשר" : "Contact"}
      </h1>
      <p className="prose-recipe mt-4">
        {locale === "he"
          ? "אשמח לשמוע מכם — שאלה על מתכון, הצעה לשיתוף פעולה, או סתם תמונה של מה שאפיתם:"
          : "I'd love to hear from you — recipe questions, collaboration ideas, or just a photo of what you baked:"}
      </p>
      <ul className="prose-recipe mt-3 list-disc space-y-1 ps-6">
        <li>
          Email:{" "}
          <a className="underline" href="mailto:hello@tonimashiah.co.il">
            hello@tonimashiah.co.il
          </a>
        </li>
        <li>
          Instagram:{" "}
          <a
            className="underline"
            href="https://www.instagram.com/cookie_monster_toni_mashiah/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @cookie_monster_toni_mashiah
          </a>
        </li>
      </ul>
    </div>
  );
}
