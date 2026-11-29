/**
 * Site content that isn't a product and isn't interface text.
 *
 * The "L'atelier" band on the home page shows a photo of the workshop at
 * work when one is set here. Without one the band is text only.
 *
 * To add it: put the photo online (a Vercel Blob link is resized by Next.js;
 * any https link works), paste its URL below, and describe it in both
 * languages for screen readers. See README.md, "The workshop photo".
 */
export const ATELIER_PHOTO: {
  url: string
  alt: { fr: string; ar: string }
} | null = {
  // Placeholder for the school project (PIE): a free-licence photo of yarn,
  // not the shop at work. Replace with a real workshop photo later.
  url: "/products/fils-texture.jpg",
  alt: {
    fr: "Pelotes de fil rose, marron et gris, empilées",
    ar: "كرات خيط بدرجات الوردي والبني والرمادي، مكدّسة فوق بعضها",
  },
}
