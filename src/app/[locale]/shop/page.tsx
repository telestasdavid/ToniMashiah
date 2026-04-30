import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

type ShopItem = {
  id: string;
  name: { he: string; en: string };
  why: { he: string; en: string };
  category: "pans" | "tools" | "mixers" | "decoration" | "specialty";
  retailers: { label: string; url: string }[];
};

// Curated, no sponsored content — matches matrix #82, #83.
const ITEMS: ShopItem[] = [
  {
    id: "kitchenaid",
    name: { he: "מיקסר עומד KitchenAid", en: "KitchenAid stand mixer" },
    why: {
      he: "הוו לישה הזה הכין אצלי כל בצק שמרים ב-15 השנים האחרונות.",
      en: "The dough hook that has handled every yeast dough I've made for 15 years.",
    },
    category: "mixers",
    retailers: [
      { label: "KSP", url: "https://www.ksp.co.il/" },
      { label: "Amazon", url: "https://www.amazon.com/" },
    ],
  },
  {
    id: "halfsheet",
    name: { he: "תבנית חצי גסטרונום", en: "Half-sheet baking pan" },
    why: {
      he: "אופים עליה הכל — מעוגיות עד פוקאצ׳ה. קונים שתיים, לא אחת.",
      en: "Bake everything on it — cookies to focaccia. Buy two, not one.",
    },
    category: "pans",
    retailers: [
      { label: "ZAP", url: "https://www.zap.co.il/" },
      { label: "Amazon", url: "https://www.amazon.com/" },
    ],
  },
  {
    id: "scoop",
    name: { he: "מצקת עוגיות בינונית", en: "Medium cookie scoop" },
    why: {
      he: "עוגיות בגודל אחיד = אפייה אחידה. הקטן הזה משנה הכל.",
      en: "Even cookies = even bake. This little tool changes everything.",
    },
    category: "tools",
    retailers: [
      { label: "Amazon", url: "https://www.amazon.com/" },
    ],
  },
  {
    id: "scale",
    name: { he: "משקל מטבח דיגיטלי", en: "Digital kitchen scale" },
    why: {
      he: "כל מתכון אצלי במשקל. בגרמים. בלי משקל אי אפשר לאפות מדויק.",
      en: "Every recipe of mine is by weight. You can't bake precisely without one.",
    },
    category: "tools",
    retailers: [
      { label: "KSP", url: "https://www.ksp.co.il/" },
      { label: "Amazon", url: "https://www.amazon.com/" },
    ],
  },
  {
    id: "piping",
    name: { he: "ערכת שקיות זילוף", en: "Piping bag & tip set" },
    why: {
      he: "לקרם, לזילוף עוגיות, לקישוט. הסט בסיסי — לא צריך להשתגע.",
      en: "For frosting, cookie piping, decorating. A basic set is plenty.",
    },
    category: "decoration",
    retailers: [{ label: "Amazon", url: "https://www.amazon.com/" }],
  },
  {
    id: "round-pan",
    name: { he: "תבנית פאי מתפרקת 24 ס״מ", en: "24cm springform pie pan" },
    why: {
      he: "התבנית של ׳באתי להרשים׳ ושל כל הצ׳יזקייקים שלי.",
      en: "The pan behind every cheesecake and the “Came to Impress” pie.",
    },
    category: "pans",
    retailers: [{ label: "ZAP", url: "https://www.zap.co.il/" }],
  },
];

const CATEGORY_ORDER: ShopItem["category"][] = [
  "pans",
  "mixers",
  "tools",
  "decoration",
  "specialty",
];

function catLabel(cat: ShopItem["category"], locale: Locale): string {
  const m: Record<ShopItem["category"], { he: string; en: string }> = {
    pans: { he: "תבניות אפייה", en: "Baking pans" },
    mixers: { he: "מערבלים ומיקסרים", en: "Mixers" },
    tools: { he: "כלים בסיסיים", en: "Essential tools" },
    decoration: { he: "כלי קישוט", en: "Decoration" },
    specialty: { he: "כלים מיוחדים", en: "Specialty" },
  };
  return m[cat][locale];
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="container-wide pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa md:text-5xl">
        {locale === "he" ? "החנות שלי" : "My kitchen shop"}
      </h1>

      {/* Impartiality claim — matrix #83 */}
      <aside
        role="note"
        className="mt-6 rounded-2xl bg-sage/10 p-5 text-sm text-cocoa ring-1 ring-sage/30"
      >
        <strong className="block font-display text-base font-bold">
          {locale === "he" ? "גילוי נאות" : "Full disclosure"}
        </strong>
        <p className="mt-1">
          {locale === "he"
            ? "אני לא עובדת עם המותגים שמופיעים כאן — אלו פשוט הכלים שאני באמת משתמשת בהם במטבח. כשאתם קונים דרך הקישורים אני מקבלת עמלת חבר קטנה, בלי שהמחיר אצלכם משתנה."
            : "I don't work with these brands — these are simply the tools I actually use. If you buy through these links I receive a small affiliate commission, at no extra cost to you."}
        </p>
      </aside>

      <div className="mt-10 space-y-12">
        {CATEGORY_ORDER.map((cat) => {
          const items = ITEMS.filter((i) => i.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <h2
                id={`cat-${cat}`}
                className="font-display text-2xl font-bold text-cocoa"
              >
                {catLabel(cat, locale)}
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((it) => (
                  <li
                    key={it.id}
                    className="flex flex-col gap-2 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-cocoa/5"
                  >
                    <h3 className="font-display text-lg font-bold text-cocoa">
                      {it.name[locale]}
                    </h3>
                    <p className="text-sm text-cocoa-soft">{it.why[locale]}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {it.retailers.map((r) => (
                        <a
                          key={r.label}
                          href={r.url}
                          target="_blank"
                          rel="sponsored nofollow noopener noreferrer"
                          className="rounded-full bg-cocoa px-3 py-1.5 text-xs font-semibold text-cream hover:bg-cocoa-soft"
                        >
                          {r.label} →
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
