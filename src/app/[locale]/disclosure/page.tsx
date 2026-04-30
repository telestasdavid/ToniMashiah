import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

const COPY: Record<Locale, { title: string; body: string[] }> = {
  he: {
    title: "גילוי נאות — שותפויות ופרסום",
    body: [
      "באתר ׳מפלצת העוגיות׳ אני ממליצה רק על מוצרים וכלים שאני באמת משתמשת בהם במטבח שלי.",
      "חלק מהקישורים בחנות הם קישורי שותף (Affiliate). כשאתם רוכשים דרך הקישורים, אני מקבלת עמלה קטנה — בלי שהמחיר אצלכם משתנה.",
      "תוכן ממומן או שיתוף פעולה מסחרי יסומן תמיד במפורש בתחילת הפוסט.",
      "אני לא חתומה על חוזה בלעדיות עם אף רשת שיווקית, ואני שומרת לעצמי את הזכות להמליץ או להסיר כל מוצר על פי שיקול דעתי.",
    ],
  },
  en: {
    title: "Affiliate Disclosure",
    body: [
      "On Cookie Monster I only recommend products I actually use in my own kitchen.",
      "Some links in the shop are affiliate links. If you buy through them I receive a small commission, at no additional cost to you.",
      "Sponsored content or paid partnerships are always clearly labeled at the top of the post.",
      "I am not under exclusivity with any retailer and reserve the right to recommend — or remove — any product at my discretion.",
    ],
  },
};

export default async function DisclosurePage({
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
