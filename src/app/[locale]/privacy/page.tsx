import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

const COPY: Record<Locale, { title: string; body: string[] }> = {
  he: {
    title: "מדיניות פרטיות",
    body: [
      "האתר ׳מפלצת העוגיות׳ מכבד את פרטיות המבקרים בו ופועל לפי חוק הגנת הפרטיות, התשמ״א-1981 ולפי GDPR ביחס למבקרים מהאיחוד האירופי.",
      "המידע הנאסף: כתובת מייל בעת הרשמה לניוזלטר, נתוני שימוש מצטברים (Plausible/GA4), ומזהי ספקי פרסום בכפוף להסכמה.",
      "השימוש במידע: שליחת תוכן ועדכונים, שיפור האתר, ומדידת ביצועים. לא מועבר מידע אישי לצדדים שלישיים שלא לצורך השירות.",
      "זכויותיך: גישה, תיקון ומחיקה — בפנייה למייל hello@tonimashiah.co.il.",
      "עוגיות: האתר משתמש בעוגיות פונקציונליות ובעוגיות אנליטיקה/פרסום בכפוף להסכמתך בבאנר.",
    ],
  },
  en: {
    title: "Privacy Policy",
    body: [
      "Cookie Monster respects visitor privacy and operates in accordance with the Israeli Privacy Protection Law (5741-1981) and the GDPR for EU visitors.",
      "Information collected: email address upon newsletter signup, aggregated analytics (Plausible/GA4), and ad-vendor identifiers subject to consent.",
      "Use of information: sending content and updates, improving the site, performance measurement. No personal information is shared with third parties beyond the service.",
      "Your rights: access, correction, and deletion by emailing hello@tonimashiah.co.il.",
      "Cookies: the site uses functional cookies and, subject to your consent, analytics/advertising cookies via the consent banner.",
    ],
  },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const c = COPY[locale];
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
