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
  image: string;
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
    image: "/products/sac-a-dos.jpg",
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
    image: "/products/pochette-du-soir.jpg",
  },
  {
    slug: "beret-raye",
    category: "accessoires",
    nameFr: "Béret rayé",
    nameAr: "بيريه مخطط",
    descriptionFr: "Béret au crochet à rayures orange, beige et crème, pour une touche chaleureuse.",
    descriptionAr: "بيريه مشغول بالكروشيه بخطوط برتقالية وبيج وكريمية، يضفي لمسة دافئة.",
    priceMad: 150, // estimate
    image: "/products/beret-raye.jpg",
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
    image: "/products/echarpes.jpg",
  },
  {
    slug: "carre-granny-bleu",
    category: "maison-et-bebe",
    nameFr: "Carré granny bleu",
    nameAr: "مربع غراني أزرق",
    descriptionFr:
      "Carré granny au crochet, du bleu roi au turquoise et au menthe autour d'un cœur bleu-gris.",
    descriptionAr: "مربع غراني مشغول بالكروشيه بدرجات الأزرق والتركوازي والنعناعي حول قلب أزرق رمادي.",
    priceMad: 40, // estimate: a single square, not the blanket (no blanket photo yet)
    image: "/products/carre-granny.jpg",
  },
  {
    slug: "lapin-amigurumi",
    category: "maison-et-bebe",
    nameFr: "Lapin amigurumi",
    nameAr: "أرنب أميغورومي",
    descriptionFr: "Petit lapin au crochet, marron et crème, aux longues oreilles.",
    descriptionAr: "أرنب صغير مشغول بالكروشيه بالبني والكريمي، بأذنين طويلتين.",
    priceMad: 180, // estimate
    image: "/products/lapin-amigurumi.jpg",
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
    image: "/products/sous-verres-fleurs.jpg",
  },
  {
    slug: "paniers-en-cordon",
    category: "maison-et-bebe",
    nameFr: "Paniers en cordon (lot de 2)",
    nameAr: "سلتان من الحبل (مجموعة من 2)",
    descriptionFr:
      "Deux petits paniers en cordon crocheté, en dégradés de rouge et d'orange, ornés d'une étiquette en bois.",
    descriptionAr:
      "سلتان صغيرتان من الحبل المشغول بالكروشيه بتدرجات الأحمر والبرتقالي، مع بطاقة خشبية.",
    priceMad: 160, // estimate, for the pair
    image: "/products/paniers-cordon.jpg",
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

  for (const p of PRODUCTS) {
    const values = {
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
    await db.insert(productImages).values({ productId: row.id, url: p.image, position: 0 });
  }

  console.log(`Seeded ${CATEGORIES.length} categories and ${PRODUCTS.length} products.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
