import { eq } from "drizzle-orm";

import { db } from "./index";
import { categories, products, productImages } from "./schema";
import { formatProductReference } from "../lib/format/money";

/**
 * Sample catalogue for the Sennara school project (PIE).
 *
 * Photos are free-licence stock pictures in `public/products/`, NOT real
 * pieces: replace a file (same name) to swap a photo. Run with
 * `npm run seed:sennara`.
 *
 * Safe to re-run: categories and products are matched by slug and updated,
 * their photos are rewritten, and nothing else in the database is touched.
 *
 * PRICES ARE ESTIMATES (MAD), set for the demo; they are not final prices.
 * Prices are stored in centimes.
 */

const CATEGORIES = [
  { slug: "sacs", nameFr: "Sacs", nameEn: "Bags", nameAr: "حقائب" },
  { slug: "echarpes", nameFr: "Écharpes", nameEn: "Scarves", nameAr: "أوشحة" },
  { slug: "accessoires", nameFr: "Accessoires", nameEn: "Accessories", nameAr: "إكسسوارات" },
  { slug: "maison-et-bebe", nameFr: "Maison et bébé", nameEn: "Home and baby", nameAr: "المنزل والطفل" },
];

const PRODUCTS: {
  slug: string;
  category: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  /** ESTIMATE, in MAD. */
  priceMad: number;
  /** Photos in `public/products/`, main photo first. */
  images: string[];
}[] = [
  {
    slug: "sac-a-dos-vert-sauge",
    category: "sacs",
    nameFr: "Sac à dos vert sauge",
    nameAr: "حقيبة ظهر أخضر فاتح",
    descriptionFr:
      "Sac à dos crocheté en point serré vert sauge, avec un rabat marron et deux boucles dorées.",
    descriptionAr: "حقيبة ظهر مشغولة بالكروشيه بلون أخضر فاتح، بغطاء بني وإبزيمين ذهبيين.",
    priceMad: 450, // estimate
    images: ["/products/sac-a-dos.jpg"],
  },
  {
    slug: "pochette-du-soir-noire",
    category: "sacs",
    nameFr: "Pochette du soir noire",
    nameAr: "حقيبة سهرة سوداء",
    descriptionFr:
      "Pochette au crochet en fil noir légèrement brillant, avec une anse de perles noires et un fermoir doré.",
    descriptionAr: "حقيبة يد صغيرة مشغولة بالكروشيه بخيط أسود لامع، بيد من الخرز الأسود وقفل ذهبي.",
    priceMad: 400, // estimate
    images: ["/products/pochette-du-soir.jpg"],
  },
  {
    slug: "beret-raye",
    category: "accessoires",
    nameFr: "Béret rayé",
    nameAr: "بيريه مخطط",
    descriptionFr: "Béret au crochet à rayures orange, beige et crème, pour une touche chaleureuse.",
    descriptionAr: "بيريه مشغول بالكروشيه بخطوط برتقالية وبيج وكريمية، يضفي لمسة دافئة.",
    priceMad: 150, // estimate
    images: ["/products/beret-raye.jpg"],
  },
  {
    slug: "echarpes-en-maille",
    category: "echarpes",
    nameFr: "Écharpes en maille",
    nameAr: "أوشحة محاكة",
    descriptionFr:
      "Écharpes en maille, grise, vert anis à franges et gris clair, pour les journées fraîches.",
    descriptionAr: "أوشحة محاكة بالرمادي الفاتح والأخضر مع الأهداب والرمادي الداكن، لأيام البرد.",
    priceMad: 200, // estimate, per scarf
    images: ["/products/echarpes.jpg"],
  },
  {
    slug: "carre-granny-bleu",
    category: "maison-et-bebe",
    nameFr: "Carré granny bleu",
    nameAr: "مربع غراني أزرق",
    descriptionFr:
      "Carré granny au crochet, du bleu roi au turquoise et au menthe autour d'un cœur bleu-gris.",
    descriptionAr: "مربع غراني مشغول بالكروشيه بدرجات الأزرق والتركوازي والنعناعي حول قلب أزرق رمادي.",
    priceMad: 40, // estimate: a single square, not the blanket
    images: ["/products/carre-granny.jpg"],
  },
  {
    slug: "lapin-amigurumi",
    category: "maison-et-bebe",
    nameFr: "Lapin amigurumi",
    nameAr: "أرنب أميغورومي",
    descriptionFr: "Petit lapin au crochet, marron et crème, aux longues oreilles.",
    descriptionAr: "أرنب صغير مشغول بالكروشيه بالبني والكريمي، بأذنين طويلتين.",
    priceMad: 180, // estimate
    images: ["/products/lapin-amigurumi.jpg"],
  },
  {
    slug: "sous-verres-fleurs",
    category: "maison-et-bebe",
    nameFr: "Sous-verres fleurs (lot de 4)",
    nameAr: "قواعد أكواب زهور (مجموعة من 4)",
    descriptionFr:
      "Sous-verres au crochet en forme de fleurs, dans des tons rose poudré et terre cuite.",
    descriptionAr: "قواعد أكواب مشغولة بالكروشيه على شكل زهور، بدرجات الوردي والقرميدي.",
    priceMad: 90, // estimate, for the set
    images: ["/products/sous-verres-fleurs.jpg"],
  },
  {
    slug: "paniers-en-cordon",
    category: "maison-et-bebe",
    nameFr: "Paniers au crochet (lot de 2)",
    nameAr: "سلتان بالكروشيه (مجموعة من 2)",
    descriptionFr:
      "Deux petits paniers au crochet, blanc et crème, au bord retourné, pour ranger les petits objets.",
    descriptionAr:
      "سلتان صغيرتان مشغولتان بالكروشيه بالأبيض والكريمي، بحافة مطوية، لتنظيم الأغراض الصغيرة.",
    priceMad: 160, // estimate, for the pair
    images: ["/products/paniers-cordon.jpg"],
  },
  {
    slug: "grand-panier-rangement",
    category: "maison-et-bebe",
    nameFr: "Grand panier de rangement",
    nameAr: "سلة تخزين كبيرة",
    descriptionFr:
      "Grand panier en cordon crocheté, beige avec un bord taupe et deux anses, pratique pour ranger les jouets.",
    descriptionAr:
      "سلة كبيرة من الحبل المشغول بالكروشيه بالبيج مع حافة بنية رمادية ويدين، مناسبة لتخزين الألعاب.",
    priceMad: 220, // estimate (not in the original list: added with the second basket photo)
    images: ["/products/grand-panier.jpg"],
  },
  // The two blankets come last: the newest piece is the one the home hero shows.
  {
    slug: "couverture-bebe-rose",
    category: "maison-et-bebe",
    nameFr: "Couverture bébé rose et crème",
    nameAr: "بطانية أطفال وردية وكريمية",
    descriptionFr:
      "Couverture au crochet en étoile, dans des rayons rose et crème qui partent d'un cœur rose pâle.",
    descriptionAr: "بطانية مشغولة بالكروشيه على شكل نجمة، بأشعة وردية وكريمية تنطلق من قلب وردي فاتح.",
    priceMad: 380, // estimate (not in the original list: added with the third photo)
    images: ["/products/couverture-bebe-rose.jpg"],
  },
  {
    slug: "couverture-granny",
    category: "maison-et-bebe",
    nameFr: "Couverture en carrés granny",
    nameAr: "بطانية من مربعات غراني",
    descriptionFr:
      "Couverture faite de carrés granny multicolores (rouge, bleu marine, orange, vert menthe), reliés par un liseré noir.",
    descriptionAr:
      "بطانية مصنوعة من مربعات غراني متعددة الألوان (أحمر وكحلي وبرتقالي وأخضر نعناعي)، موصولة بحاشية سوداء.",
    priceMad: 500, // estimate
    images: ["/products/couverture-granny.jpg", "/products/couverture-granny-2.jpg"],
  },
];

async function seed() {
  console.log("Seeding the Sennara catalogue...");

  const categoryIds = new Map<string, number>();
  for (const c of CATEGORIES) {
    const [row] = await db
      .insert(categories)
      .values({ ...c, isComingSoon: false })
      .onConflictDoUpdate({
        target: categories.slug,
        set: { nameFr: c.nameFr, nameEn: c.nameEn, nameAr: c.nameAr, isComingSoon: false },
      })
      .returning({ id: categories.id });
    categoryIds.set(c.slug, row.id);
  }

  // A fixed creation time per piece, in list order, so the last one (the newest)
  // is always the one the home hero shows, however many times the seed runs.
  const BASE_TIME = Date.UTC(2026, 0, 1);

  for (const [index, p] of PRODUCTS.entries()) {
    const values = {
      createdAt: new Date(BASE_TIME + index * 60_000),
      slug: p.slug,
      categoryId: categoryIds.get(p.category)!,
      nameFr: p.nameFr,
      nameAr: p.nameAr,
      // Legacy English columns are NOT NULL: they copy the French text.
      nameEn: p.nameFr,
      descriptionFr: p.descriptionFr,
      descriptionAr: p.descriptionAr,
      descriptionEn: p.descriptionFr,
      price: p.priceMad * 100,
      isActive: true,
      isSoldOut: false,
    };
    const [row] = await db
      .insert(products)
      .values(values)
      .onConflictDoUpdate({ target: products.slug, set: values })
      .returning({ id: products.id, reference: products.reference });

    if (!row.reference) {
      await db
        .update(products)
        .set({ reference: formatProductReference(row.id) })
        .where(eq(products.id, row.id));
    }

    // Only this product's own photo rows are rewritten.
    await db.delete(productImages).where(eq(productImages.productId, row.id));
    await db
      .insert(productImages)
      .values(p.images.map((url, position) => ({ productId: row.id, url, position })));
  }

  console.log(`Seeded ${CATEGORIES.length} categories and ${PRODUCTS.length} products.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
