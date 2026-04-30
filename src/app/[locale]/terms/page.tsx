import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

const COPY: Record<Locale, { title: string; body: string[] }> = {
  he: {
    title: "תנאי שימוש",
    body: [
      "השימוש באתר כפוף לתנאים אלה. השימוש מהווה הסכמה.",
      "התוכן באתר הוא קניין רוחני של טוני משיח. אסור להעתיק, לשכפל או להפיץ ללא רשות בכתב.",
      "המתכונים נבדקו במטבח הביתי שלי. אופן הביצוע, התנור והמרכיבים אצלכם עשויים להשפיע על התוצאה.",
      "אין להסתמך על המידע באתר כייעוץ רפואי או תזונתי. במקרה של אלרגיה, התייעצו עם רופא.",
    ],
  },
  en: {
    title: "Terms of Service",
    body: [
      "Use of this site constitutes acceptance of these terms.",
      "All content is the intellectual property of Toni Mashiah. Do not copy, reproduce, or distribute without written permission.",
      "Recipes are tested in my home kitchen. Your oven, ingredients, and technique may affect the result.",
      "This site does not provide medical or dietary advice. In case of allergy or condition, consult a physician.",
    ],
  },
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const c = COPY[raw as Locale];
  return (
    <div className="container-prose pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa">{c.title}</h1>
      <div className="prose-recipe mt-6">
        {c.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
