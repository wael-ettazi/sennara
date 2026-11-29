/**
 * Descriptive alt text for the product photos in `public/products/`, keyed by
 * the image URL stored in `product_images.url`.
 *
 * The database has no alt column, so the product page looks the text up here
 * and falls back to the product name for any photo that is not listed (for
 * example a photo added later in /admin).
 *
 * To swap a photo for a real one, replace the file (same name) or add a new
 * key; keep the French and Arabic texts in step.
 */
export const PRODUCT_PHOTO_ALT: Record<string, { fr: string; ar: string }> = {
  "/products/sac-a-dos.jpg": {
    fr: "Sac à dos au crochet vert sauge, avec un rabat marron et deux boucles dorées, posé à plat sur un tissu clair",
    ar: "حقيبة ظهر مشغولة بالكروشيه بلون أخضر فاتح، بغطاء بني وإبزيمين ذهبيين، موضوعة على قماش فاتح",
  },
  "/products/pochette-du-soir.jpg": {
    fr: "Une main tient une pochette noire au crochet, avec une anse de perles noires et un fermoir doré",
    ar: "يد تمسك حقيبة يد سوداء مشغولة بالكروشيه، بيد من الخرز الأسود وقفل ذهبي",
  },
  "/products/beret-raye.jpg": {
    fr: "Une main tient un béret au crochet à rayures orange, beige et crème",
    ar: "يد تمسك بيريه مشغولًا بالكروشيه بخطوط برتقالية وبيج وكريمية",
  },
  "/products/echarpes.jpg": {
    fr: "Pile de trois écharpes en maille : gris clair, vert anis à franges et gris foncé",
    ar: "ثلاثة أوشحة محاكة فوق بعضها: رمادي فاتح وأخضر مع أهداب ورمادي داكن",
  },
  "/products/carre-granny.jpg": {
    fr: "Gros plan sur un carré granny au crochet, du bleu roi au turquoise et au menthe, sur un fond vert d'eau",
    ar: "لقطة قريبة لمربع غراني مشغول بالكروشيه بدرجات الأزرق والتركوازي والنعناعي على خلفية خضراء مائية",
  },
  "/products/lapin-amigurumi.jpg": {
    fr: "Petit lapin amigurumi marron et crème aux longues oreilles, entouré d'œufs blancs tachetés sur fond noir",
    ar: "أرنب صغير مشغول بالكروشيه بالبني والكريمي بأذنين طويلتين، تحيط به بيضات بيضاء منقطة على خلفية سوداء",
  },
  "/products/sous-verres-fleurs.jpg": {
    fr: "Sous-verres au crochet en forme de fleurs, roses et orange, à côté d'une tasse de thé sur une table en bois clair",
    ar: "قواعد أكواب مشغولة بالكروشيه على شكل زهور وردية وبرتقالية بجانب فنجان شاي على طاولة خشبية فاتحة",
  },
  "/products/couverture-granny.jpg": {
    fr: "Gros plan sur un carré granny rouge, crème et vert menthe, bordé de noir, au milieu d'une couverture de carrés multicolores",
    ar: "لقطة قريبة لمربع غراني أحمر وكريمي وأخضر نعناعي بحاشية سوداء وسط بطانة من مربعات متعددة الألوان",
  },
  "/products/couverture-granny-2.jpg": {
    fr: "Gros plan sur un carré granny orange, bleu marine et lilas, bordé de noir, au milieu d'une couverture de carrés multicolores",
    ar: "لقطة قريبة لمربع غراني برتقالي وكحلي وبنفسجي فاتح بحاشية سوداء وسط بطانة من مربعات متعددة الألوان",
  },
  "/products/couverture-bebe-rose.jpg": {
    fr: "Gros plan sur une couverture au crochet en étoile, aux rayons rose et crème autour d'un cœur rose pâle",
    ar: "لقطة قريبة لبطانية مشغولة بالكروشيه على شكل نجمة بأشعة وردية وكريمية حول قلب وردي فاتح",
  },
  "/products/paniers-cordon.jpg": {
    fr: "Deux petits paniers au crochet blanc et crème sur une étagère : l'un contient des cotons, l'autre des cotons-tiges",
    ar: "سلتان صغيرتان مشغولتان بالكروشيه بالأبيض والكريمي على رف: إحداهما فيها قطن والأخرى فيها أعواد قطنية",
  },
  "/products/grand-panier.jpg": {
    fr: "Grand panier en cordon crocheté beige à bord taupe et deux anses, rempli de jouets en briques colorées, posé sur un parquet",
    ar: "سلة كبيرة من الحبل المشغول بالكروشيه بالبيج بحافة بنية رمادية ويدين، مليئة بألعاب مكعبات ملونة، موضوعة على أرضية خشبية",
  },
};

/** Alt text for a product photo, in the given language, or `fallback`. */
export function productPhotoAlt(
  url: string | undefined,
  lang: "fr" | "ar",
  fallback: string,
): string {
  return (url && PRODUCT_PHOTO_ALT[url]?.[lang]) || fallback;
}
