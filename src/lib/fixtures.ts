import type { Author, Recipe } from "./types";

const toni: Author = {
  _id: "author-toni",
  name: { he: "טוני משיח", en: "Toni Mashiah" },
  slug: "toni-mashiah",
  bio: {
    he: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "מי שלא מכיר/ה אותי — קוראים לי טוני משיח, אמא לחבורה רעשנית ומדהימה, ובלוגרית. המקצוע שלי הוא עיצוב אופנה אבל התנור קרא לי, אז עזבתי הכל ובאתי. בבלוג ׳מפלצת העוגיות׳ אני מתעסקת בכל מה שקשור לאפיה ובישול בצורה קלה וכיפית — הכל מפורט לפי שלבים, כי לא כולנו נולדנו עם מערוך ביד.",
          },
        ],
      },
    ],
    en: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "I'm Toni Mashiah — mom of a beautiful, noisy crew and a fashion-designer-turned-baker. On Cookie Monster I share easy, joyful baking and home cooking, photo-and-video step-by-step, because nobody is born holding a rolling pin.",
          },
        ],
      },
    ],
  },
  socials: {
    instagram: "https://www.instagram.com/cookie_monster_toni_mashiah/",
    youtube: "https://www.youtube.com/@--ToniMashiah",
  },
};

export const sampleRecipes: Recipe[] = [
  {
    _id: "r-bati-leharshim",
    slug: "bati-leharshim",
    title: { he: "באתי להרשים — פאי פירות קליל", en: "“Came to Impress” Fruit Pie" },
    excerpt: {
      he: "פאי פירות קל-קל-קל וטעים, שנראה כאילו עבדתם כל הלילה במטבח (אז זהו, שלא).",
      en: "An absurdly easy fruit pie that looks like you stayed up all night baking. (You didn't.)",
    },
    intro: {
      he: [
        {
          _type: "block",
          children: [
            {
              _type: "span",
              text: "לא חשבתם שאניח לכם להגיע בלי עוגת רושם אחת... נכון? עוגת רושם קלה־קלה־קלה — אבל פשוט טעימה ועם פירות צבעוניים שלא פחות.",
            },
          ],
        },
      ],
      en: [
        {
          _type: "block",
          children: [
            {
              _type: "span",
              text: "You didn't think I'd let you show up empty-handed, did you? This pie is impossibly easy — but the colorful fruit topping makes it look like a showstopper.",
            },
          ],
        },
      ],
    },
    heroImage: {
      url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1600&q=80",
      alt: { he: "פאי פירות צבעוני עם תותים, קיווי ופירות יער", en: "Colorful fruit pie" },
      width: 1600,
      height: 900,
    },
    publishedAt: "2014-12-22",
    lastTestedAt: "2025-09-10",
    prepMinutes: 20,
    cookMinutes: 0,
    totalMinutes: 80,
    servings: 10,
    cuisine: ["israeli"],
    mealType: ["dessert"],
    course: ["pies-tarts"],
    occasion: ["entertaining", "shabbat"],
    dietary: ["dairy", "passover"],
    keywords: { he: "פאי פירות, עוגת רושם, פסח, חלבי", en: "fruit pie, easy, dairy, Passover" },
    ingredientGroups: [
      {
        _key: "g-base",
        heading: { he: "לבסיס", en: "Crust" },
        items: [
          {
            _key: "i1",
            amount: 1,
            unit: "piece",
            name: { he: "חבילת עוגיות כשרות לפסח", en: "package of Passover-kosher cookies" },
          },
          {
            _key: "i2",
            amount: 100,
            unit: "g",
            name: { he: "חמאה מומסת", en: "melted butter" },
          },
          {
            _key: "i3",
            amount: 0.5,
            unit: "cup",
            name: { he: "אגוזי מלך", en: "walnuts" },
          },
          {
            _key: "i4",
            amount: 0.5,
            unit: "cup",
            name: { he: "שוקולד צ׳יפס", en: "chocolate chips" },
          },
        ],
      },
      {
        _key: "g-cream",
        heading: { he: "לקרם", en: "Cream filling" },
        items: [
          {
            _key: "i5",
            amount: 500,
            unit: "ml",
            name: { he: "שמנת מתוקה", en: "heavy cream" },
          },
          {
            _key: "i6",
            amount: 1,
            unit: "piece",
            name: { he: "אינסטנט פודינג וניל", en: "instant vanilla pudding" },
          },
          {
            _key: "i7",
            amount: 240,
            unit: "ml",
            name: { he: "חלב", en: "milk" },
          },
        ],
      },
    ],
    steps: [
      {
        _key: "s1",
        text: {
          he: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "טוחנים במעבד מזון את העוגיות, השוקולד והאגוזים לדק. מוסיפים חמאה ולוחצים כמה פולסים לאיחוד.",
                },
              ],
            },
          ],
          en: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "Pulse cookies, chocolate, and walnuts in a food processor until fine. Add melted butter and pulse to combine.",
                },
              ],
            },
          ],
        },
      },
      {
        _key: "s2",
        text: {
          he: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "מצמידים את התערובת לתבנית פאי מתפרקת בקוטר 24 ס״מ ומהדקים עם כף. מקפיאים 30 דקות.",
                },
              ],
            },
          ],
          en: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "Press into a 24cm springform pie pan, packing tightly with the back of a spoon. Freeze 30 min.",
                },
              ],
            },
          ],
        },
      },
      {
        _key: "s3",
        text: {
          he: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "מקציפים שמנת ואינסטנט פודינג לקצף יציב, מוסיפים בהדרגה את החלב. שוטחים על הקלתית.",
                },
              ],
            },
          ],
          en: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "Whip cream with pudding mix to stiff peaks, then drizzle in milk slowly. Spread over crust.",
                },
              ],
            },
          ],
        },
      },
      {
        _key: "s4",
        text: {
          he: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "מסדרים פירות חתוכים על הקרם בעין נדיבה. מברישים בריבת משמש מחוממת לברק. מקררים שעה לפני הגשה.",
                },
              ],
            },
          ],
          en: [
            {
              _type: "block",
              children: [
                {
                  _type: "span",
                  text: "Arrange sliced fruit generously. Brush with warmed apricot jam for shine. Chill 1 hr before serving.",
                },
              ],
            },
          ],
        },
      },
    ],
    nutrition: { calories: 320, servingSize: "1 slice" },
    rating: { ratingValue: 4.8, reviewCount: 142 },
    author: toni,
  },
  {
    _id: "r-yeast-cake",
    slug: "ugot-shmarim-parve",
    title: {
      he: "עוגות שמרים פרווה מטריפות",
      en: "Knockout Parve Yeast Cakes",
    },
    excerpt: {
      he: "בצק שמרים רך, מנצח, פרווה — מתאים לסעודות שבת ולכל אורח שייכנס.",
      en: "A pillowy, foolproof parve yeast dough — perfect for Shabbat or any guest.",
    },
    intro: {
      he: [{ _type: "block", children: [{ _type: "span", text: "הבצק הזה הוא המבצק שלי. רך, גמיש, מתפיח יפה ופרווה." }] }],
      en: [{ _type: "block", children: [{ _type: "span", text: "This is my workhorse dough — soft, stretchy, and reliably parve." }] }],
    },
    heroImage: {
      url: "https://images.unsplash.com/photo-1568827999250-3f6afff96e66?w=1600&q=80",
      alt: { he: "עוגת שמרים מסולסלת זהובה", en: "Golden braided yeast cake" },
      width: 1600,
      height: 900,
    },
    publishedAt: "2026-01-04",
    lastTestedAt: "2026-01-04",
    prepMinutes: 30,
    cookMinutes: 35,
    totalMinutes: 180,
    servings: 16,
    cuisine: ["israeli"],
    mealType: ["dessert", "holiday-table"],
    course: ["breads", "cakes"],
    occasion: ["shabbat", "rosh-hashanah", "entertaining"],
    dietary: ["parve"],
    keywords: { he: "עוגת שמרים, פרווה, שבת", en: "yeast cake, parve, shabbat" },
    ingredientGroups: [
      {
        _key: "g-dough",
        heading: { he: "לבצק", en: "Dough" },
        items: [
          { _key: "i1", amount: 1000, unit: "g", name: { he: "קמח לחם", en: "bread flour" } },
          { _key: "i2", amount: 100, unit: "g", name: { he: "סוכר", en: "sugar" } },
          { _key: "i3", amount: 50, unit: "g", name: { he: "שמרים טריים", en: "fresh yeast" } },
          { _key: "i4", amount: 500, unit: "ml", name: { he: "חלב סויה פושר", en: "warm soy milk" } },
          { _key: "i5", amount: 2, unit: "piece", name: { he: "ביצים L", en: "large eggs" } },
          { _key: "i6", amount: 100, unit: "ml", name: { he: "שמן", en: "oil" } },
          { _key: "i7", amount: 1, unit: "tsp", name: { he: "מלח", en: "salt" } },
        ],
      },
    ],
    steps: [
      {
        _key: "s1",
        text: {
          he: [{ _type: "block", children: [{ _type: "span", text: "מערבלים את כל המרכיבים במיקסר עם וו לישה 8 דקות עד בצק חלק וגמיש." }] }],
          en: [{ _type: "block", children: [{ _type: "span", text: "Knead all ingredients with the dough hook for 8 minutes until smooth and elastic." }] }],
        },
      },
      {
        _key: "s2",
        text: {
          he: [{ _type: "block", children: [{ _type: "span", text: "מתפיחים שעה במקום חמים, עד הכפלת נפח." }] }],
          en: [{ _type: "block", children: [{ _type: "span", text: "Proof in a warm spot for 1 hour, until doubled." }] }],
        },
      },
      {
        _key: "s3",
        text: {
          he: [{ _type: "block", children: [{ _type: "span", text: "מרדדים, ממלאים, מסלסלים. מתפיחים שוב 45 דקות. אופים ב-180°C כ-35 דקות." }] }],
          en: [{ _type: "block", children: [{ _type: "span", text: "Roll, fill, braid. Second rise 45 min. Bake at 180°C/355°F for ~35 minutes." }] }],
        },
      },
    ],
    rating: { ratingValue: 4.9, reviewCount: 87 },
    author: toni,
  },
  {
    _id: "r-jons-cookies",
    slug: "ugiyot-shokolad-tsips-jon",
    title: { he: "עוגיות שוקולד צ׳יפס של ג׳ון", en: "Jon's Chocolate Chip Cookies" },
    excerpt: { he: "עוגיות חמאה רכות במרכז, פריכות בקצוות.", en: "Soft-center, crisp-edge butter cookies." },
    intro: {
      he: [{ _type: "block", children: [{ _type: "span", text: "המתכון שכל הילדים מבקשים שוב ושוב." }] }],
      en: [{ _type: "block", children: [{ _type: "span", text: "The cookie my kids beg for, week after week." }] }],
    },
    heroImage: {
      url: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1600&q=80",
      alt: { he: "עוגיות שוקולד צ׳יפס מקוררות", en: "Stack of chocolate chip cookies" },
      width: 1600,
      height: 900,
    },
    publishedAt: "2025-02-27",
    lastTestedAt: "2025-12-01",
    prepMinutes: 15,
    cookMinutes: 12,
    totalMinutes: 27,
    servings: 24,
    cuisine: ["american-classic"],
    mealType: ["dessert", "snack"],
    course: ["cookies"],
    occasion: ["kids-friendly", "weeknight"],
    dietary: ["dairy"],
    keywords: { he: "עוגיות, שוקולד צ׳יפס", en: "cookies, chocolate chip" },
    ingredientGroups: [
      {
        _key: "g1",
        items: [
          { _key: "i1", amount: 230, unit: "g", name: { he: "חמאה רכה", en: "softened butter" } },
          { _key: "i2", amount: 200, unit: "g", name: { he: "סוכר חום", en: "brown sugar" } },
          { _key: "i3", amount: 100, unit: "g", name: { he: "סוכר לבן", en: "white sugar" } },
          { _key: "i4", amount: 2, unit: "piece", name: { he: "ביצים L", en: "large eggs" } },
          { _key: "i5", amount: 350, unit: "g", name: { he: "קמח", en: "all-purpose flour" } },
          { _key: "i6", amount: 1, unit: "tsp", name: { he: "סודה לשתיה", en: "baking soda" } },
          { _key: "i7", amount: 300, unit: "g", name: { he: "שוקולד צ׳יפס", en: "chocolate chips" } },
        ],
      },
    ],
    steps: [
      {
        _key: "s1",
        text: {
          he: [{ _type: "block", children: [{ _type: "span", text: "מקציפים חמאה וסוכרים, מוסיפים ביצים, ואז את היבשים. מקפלים את השוקולד." }] }],
          en: [{ _type: "block", children: [{ _type: "span", text: "Cream butter and sugars, beat in eggs, then dry ingredients. Fold in chocolate." }] }],
        },
      },
      {
        _key: "s2",
        text: {
          he: [{ _type: "block", children: [{ _type: "span", text: "מקררים את הבצק 30 דקות. אופים ב-180°C כ-11–12 דקות." }] }],
          en: [{ _type: "block", children: [{ _type: "span", text: "Chill dough 30 min. Bake at 180°C/355°F for 11–12 minutes." }] }],
        },
      },
    ],
    rating: { ratingValue: 4.9, reviewCount: 311 },
    author: toni,
  },
];
