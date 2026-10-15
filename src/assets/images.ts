/**
 * Image catalog — original JPG bytes (no re-encode).
 * Vite resolves URLs with the correct base path for GitHub Pages.
 */

/* ── Hero (landscape) ── */
import hero01 from './images/hero-01-autumn-minimal.jpg';
import hero02 from './images/hero-02-elite-tailoring.jpg';
import hero03 from './images/hero-03-silk-minimal.jpg';

/* ── Bento categories ── */
import bentoWomen from './images/bento-women.jpg';
import bentoMen from './images/bento-men.jpg';
import bentoAccessories from './images/bento-accessories.jpg';
import bentoKids from './images/bento-kids.jpg';

/* ── Lookbook ── */
import lookbook01 from './images/lookbook-01-nordic.jpg';
import lookbook02 from './images/lookbook-02-italian.jpg';
import lookbook03 from './images/lookbook-03-silk.jpg';
import lookbook04 from './images/lookbook-04-boots.jpg';

/* ── Gallery editorial spreads ── */
import galleryEd1Main from './images/gallery-ed1-main.jpg';
import galleryEd1Secondary from './images/gallery-ed1-secondary.jpg';
import galleryEd2Main from './images/gallery-ed2-main.jpg';
import galleryEd2Secondary from './images/gallery-ed2-secondary.jpg';
import galleryEd3Main from './images/gallery-ed3-main.jpg';
import galleryEd3Secondary from './images/gallery-ed3-secondary.jpg';

/* ── Collection banners ── */
import collectionC1 from './images/collection-c1-autumn.jpg';
import collectionC2 from './images/collection-c2-tailoring.jpg';
import collectionC3 from './images/collection-c3-accessories.jpg';

/* ── Products ── */
import p1Front from './images/products/product-p1-front.jpg';
import p1Angle from './images/products/product-p1-45.jpg';
import p1Back from './images/products/product-p1-back.jpg';
import p1Detail from './images/products/product-p1-detail.jpg';
import p2Front from './images/products/product-p2-front.jpg';
import p2Angle from './images/products/product-p2-45.jpg';
import p2Back from './images/products/product-p2-back.jpg';
import p2Detail from './images/products/product-p2-detail.jpg';
import p3Front from './images/products/product-p3-front.jpg';
import p4Front from './images/products/product-p4-front.jpg';
import p5Front from './images/products/product-p5-front.jpg';
import p6Front from './images/products/product-p6-front.jpg';
import p7Front from './images/products/product-p7-front.jpg';
import p8Front from './images/products/product-p8-front.jpg';
import p9Front from './images/products/product-p9-front.jpg';
import p10Front from './images/products/product-p10-front.jpg';
import p11Front from './images/products/product-p11-front.jpg';
import p12Front from './images/products/product-p12-front.jpg';
import p13Front from './images/products/product-p13-front.jpg';
import p14Front from './images/products/product-p14-front.jpg';
import p15Front from './images/products/product-p15-front.jpg';
import p16Front from './images/products/product-p16-front.jpg';
import p17Front from './images/products/product-p17-front.jpg';
import p18Front from './images/products/product-p18-front.jpg';
import p19Front from './images/products/product-p19-front.jpg';
import p20Front from './images/products/product-p20-front.jpg';

export const heroImages = {
  autumnMinimal: hero01,
  eliteTailoring: hero02,
  silkMinimal: hero03,
} as const;

export const bentoImages = {
  women: bentoWomen,
  men: bentoMen,
  accessories: bentoAccessories,
  kids: bentoKids,
} as const;

export const lookbookImages = {
  nordic: lookbook01,
  italian: lookbook02,
  silk: lookbook03,
  boots: lookbook04,
} as const;

export const galleryImages = {
  ed1: { main: galleryEd1Main, secondary: galleryEd1Secondary },
  ed2: { main: galleryEd2Main, secondary: galleryEd2Secondary },
  ed3: { main: galleryEd3Main, secondary: galleryEd3Secondary },
} as const;

export const collectionImages = {
  c1: collectionC1,
  c2: collectionC2,
  c3: collectionC3,
} as const;

export const productImages = {
  p1: {
    images: [p1Front, p1Angle, p1Back, p1Detail],
    views360: [p1Front, p1Angle, p1Back, p1Detail],
  },
  p2: {
    images: [p2Front, p2Angle, p2Back, p2Detail],
    views360: [p2Front, p2Angle, p2Back, p2Detail],
  },
  p3: { images: [p3Front, lookbook03] },
  p4: { images: [p4Front, bentoMen] },
  p5: { images: [p5Front, galleryEd3Main] },
  p6: { images: [p6Front, bentoWomen] },
  p7: { images: [p7Front] },
  p8: { images: [p8Front] },
  p9: { images: [p9Front, bentoKids] },
  p10: { images: [p10Front] },
  p11: { images: [p11Front] },
  p12: { images: [p12Front] },
  p13: { images: [p13Front] },
  p14: { images: [p14Front] },
  p15: { images: [p15Front] },
  p16: { images: [p16Front] },
  p17: { images: [p17Front, lookbook04] },
  p18: { images: [p18Front] },
  p19: { images: [p19Front] },
  p20: { images: [p20Front] },
} as const;
