# ZARA ELITE — راهنمای دیزاین و پرامپت تولید تصویر

سند مرجع برای تولید تصاویر هم‌خوان با هویت بصری پروژه.  
آخرین به‌روزرسانی بر اساس کدبیس فعلی (`src/assets/images`, کامپوننت‌ها و `mockData`).

---

## فهرست مطالب

1. [هویت بصری و دیزاین سیستم](#1-هویت-بصری-و-دیزاین-سیستم)
2. [وضعیت فعلی تصاویر](#2-وضعیت-فعلی-تصاویر)
3. [فهرست کامل محل‌های استفاده از تصویر](#3-فهرست-کامل-محل‌های-استفاده-از-تصویر)
4. [استایل مشترک پرامپت‌ها](#4-استایل-مشترک-پرامپت‌ها)
5. [پرامپت هیرو](#5-پرامپت-هیرو)
6. [پرامپت بنتو دسته‌ها](#6-پرامپت-بنتو-دسته‌ها)
7. [پرامپت لوک‌بوک](#7-پرامپت-لوک‌بوک)
8. [پرامپت گالری ادیتوریال](#8-پرامپت-گالری-ادیتوریال)
9. [پرامپت بنر کالکشن‌ها (اختیاری)](#9-پرامپت-بنر-کالکشن‌ها-اختیاری)
10. [پرامپت محصولات](#10-پرامپت-محصولات)
11. [اولویت تولید و نسبت ابعاد](#11-اولویت-تولید-و-نسبت-ابعاد)
12. [نام‌گذاری پیشنهادی فایل‌ها](#12-نام‌گذاری-پیشنهادی-فایل‌ها)

---

## 1. هویت بصری و دیزاین سیستم

### برند و جایگاه

| مورد | توضیح |
|------|--------|
| نام برند | **ZARA ELITE** |
| جایگاه | بوتیک لوکس quiet luxury / atelier (نه streetwear) |
| لحن | آتلیه میلان–سوئد، دوخت دستی، کشمیر، چرم ایتالیایی، سالن پرو پاسداران |
| زبان UI | فارسی RTL (اولیه) + لیبل‌های انگلیسی uppercase |
| شعارهای کلیدی | `ZARA Elite Autumn Minimal` · `Elite Tailoring Series` · `Luxe Accoutrements` |

### پالت رنگ (`src/index.css`)

| توکن | Hex | نقش |
|------|-----|-----|
| `--color-nude-base` | `#FAF6F0` | بوم گرم ivory |
| `--color-nude-panel` | `#F5EFEB` | پنل شنی / پس‌زمینه لوک‌بوک |
| `--color-nude-card` | `#FFFFFF` | کارت محصول |
| `--color-nude-border` | `#E8DFD5` | بوردر خاکی |
| `--color-nude-dark` | `#231911` | متن اصلی (قهوه برشته) |
| `--color-nude-muted` | `#6E5C4E` | متن ثانویه |
| `--color-nude-accent` | `#A4856E` | اکسنت چرمی / صحرا |
| `--color-nude-accent-light` | `#F2EBE5` | اکسنت کرم روشن |
| `--color-nude-hover` | `#423225` | هاور تیره |
| هیرو (hard-coded) | `#19130F` | پس‌زمینه سینمایی تیره |

### تایپوگرافی

| فونت | نقش |
|------|-----|
| **Vazirmatn** | UI و متن فارسی |
| **Playfair Display** | لوگو، تیتر ادیتوریال، نقل‌قول |
| **Space Grotesk** | لیبل‌های انگلیسی، قیمت، تگ |

### زیبایی‌شناسی کلی

- بدنه سایت: روشن، nude / ivory گرم
- هیرو: تیره، سینمایی، با گرادیان قهوه‌ای
- کارت‌ها: `rounded-sm`، بوردر clay، بدون سایه اغراق‌آمیز
- موشن: fade/scale نرم، zoom آهسته روی تصویر، خطوط SVG «haute couture»
- **اجتناب از:** بنفش، نئون، glow، pillهای زیاد، کارت در هیرو

---

## 2. وضعیت فعلی تصاویر

| مورد | وضعیت |
|------|--------|
| مسیر فایل‌ها | `src/assets/images/img1.png` … `img4.png` |
| API | `getImage(index)` در `src/assets/images.ts` |
| تعداد فایل یکتا | **۴** |
| ابعاد فعلی | حدود ۱۹۱۴×۹۶۰ (landscape ~۲:۱) |
| مشکل | همان ۴ فایل برای هیرو، بنتو، لوک‌بوک، گالری و هر ۲۰ محصول تکرار می‌شود |

> هدف این سند: تولید تصاویر **جدا برای هر نقش بصری** تا reuse اشتباه حذف شود.

---

## 3. فهرست کامل محل‌های استفاده از تصویر

### ۳.۱ بازاریابی و ادیتوریال

| # | محل | فایل کامپوننت | تعداد اسلات | نسبت پیشنهادی | نوع |
|---|-----|---------------|-------------|---------------|-----|
| A1 | هیرو کاروسل | `HeroSection.tsx` | ۳ | ۱۶:۹ یا ۲۱:۹ | لایف‌استایل سینمایی |
| A2 | بنتو دسته‌ها | `BentoCategories.tsx` | ۴ | ۳:۴ | لایف‌استایل / still-life |
| A3 | لوک‌بوک افقی | `Lookbook.tsx` | ۴ | ۳:۴ | ادیتوریال پرتره |
| A4 | اسپرد گالری | `GalleriesPage.tsx` | ۶ (۳ جفت) | ۴:۵ + ۳:۴ | ادیتوریال |
| A5 | بنر کالکشن | `mockData.ts` → `collections` | ۳ | ۱۶:۹ | **فعلاً در UI رندر نمی‌شود** |

### ۳.۲ تجارت / محصول

| # | محل | فایل | منبع تصویر | نسبت |
|---|-----|------|------------|------|
| B1 | کارت محصول | `ProductCard.tsx` | `product.images[0]` | ۳:۴ |
| B2 | صفحه جزئیات | `ProductDetailPage.tsx` | `images[]` + `views360[]` | ۳:۴ |
| B3 | Quick View | `QuickViewModal.tsx` | همان | ۳:۴ / contain |
| B4 | سبد خرید | `CartDrawer.tsx` | `images[0]` | مربع ۸۰×۸۰ (کراپ) |
| B5 | علاقه‌مندی‌ها | `App.tsx` | `images[0]` | مربع ۶۴×۶۴ (کراپ) |

### ۳.۳ بدون تصویر رستر

| محل | توضیح |
|-----|--------|
| `Header.tsx` | فقط SVG / تایپ لوگو |
| `ContactPage.tsx` | نقشه SVG، بدون عکس |

### ۳.۴ نگاشت فعلی `getImage` (وضعیت موقت)

| ایندکس | فایل | استفاده تقریبی فعلی |
|--------|------|---------------------|
| `0` | `img1.png` | هیرو ۰۱، بچه‌ها، چند محصول |
| `1` | `img2.png` | هیرو ۰۲، اکسسوری بنتو، لوک ۲ |
| `2` | `img3.png` | هیرو ۰۳، مردان بنتو، گالری |
| `3` | `img4.png` | زنان بنتو، لوک ۱ و ۴، چند محصول |

---

## 4. استایل مشترک پرامپت‌ها

این بلوک را **به ابتدای هر پرامپت** بچسبانید:

```text
Quiet luxury fashion photography for "ZARA ELITE", warm nude palette (#FAF6F0 ivory, #A4856E Sahara tan, #231911 roasted coffee), soft natural daylight, shallow depth of field, visible fabric texture, European atelier aesthetic, editorial Hasselblad look, slightly warm desaturated grade, minimal props, no neon, no logos, no text overlays, no watermarks, photorealistic, 8K detail
```

### قوانین منفی (Negative / Avoid)

```text
neon colors, purple gradients, cyberpunk, street graffiti, busy collage, heavy HDR, plastic mannequin shine, watermark, brand logo text, UI mockup chrome, cartoon, low resolution, harsh flash
```

---

## 5. پرامپت هیرو

**کامپوننت:** `src/components/HeroSection.tsx`  
**نمایش:** `background-image` فول‌بلید + گرادیان تیره چپ→راست برای خوانایی متن RTL  
**نسبت:** ۲۱:۹ یا ۱۶:۹ · رزولوشن پیشنهادی ۲۵۶۰×۱۰۸۰ یا بالاتر

### H1 — اسلاید ۰۱ · Autumn Minimal

**موضوع کپی UI:** استایل منحصر به فرد · پالتو فتر و بارانی کلاسیک · سوئد و ایتالیا

```text
Cinematic wide 21:9 hero fashion photo, elegant Middle Eastern or European woman mid-30s in a long sandy-beige belted trench coat (#d2b48c), walking through misty Nordic autumn street at golden hour, wool felt texture sharp in foreground, dark chocolate and cream color grade matching #19130F mood, left side of frame slightly darker for RTL text overlay, quiet luxury, no face-centered close-up competing with typography, fashion editorial, photorealistic
```

**نام فایل پیشنهادی:** `hero-01-autumn-minimal.webp`

---

### H2 — اسلاید ۰۲ · Elite Tailoring

**موضوع کپی UI:** کالکشن مردانه پشم · کت دبل‌برست و کشمیر

```text
Cinematic wide 21:9 hero, sophisticated man in charcoal double-breasted merino-cashmere blazer, Italian atelier hallway with soft window light, tailored shoulders and silk lining hint visible, moody warm brown shadows #231911, shallow DOF, left darker for text, quiet luxury menswear campaign, photorealistic
```

**نام فایل پیشنهادی:** `hero-02-elite-tailoring.webp`

---

### H3 — اسلاید ۰۳ · Luxe Accoutrements / Silk

**موضوع کپی UI:** ابریشم و لنین بلژیکی · رنگ‌های خنثی مات

```text
Cinematic wide 21:9 hero, woman in pearl-ivory mulberry silk tie-neck blouse under soft Belgian linen layers, muted neutral studio with cream #FAF6F0 walls, delicate fabric sheen, ethereal quiet luxury, soft shadows, space on left for Persian headline overlay, photorealistic editorial
```

**نام فایل پیشنهادی:** `hero-03-silk-minimal.webp`

---

## 6. پرامپت بنتو دسته‌ها

**کامپوننت:** `src/components/BentoCategories.tsx`  
**نمایش:** `object-cover` + وینیت تیره پایین برای عنوان سفید · zoom در hover

| اسلات | دسته | اندازه UI | نسبت |
|-------|------|-----------|------|
| B1 | زنان | بزرگ `col-span-2 row-span-2` | ۳:۴ یا ۴:۵ |
| B2 | مردان | بلند `row-span-2` | ۳:۴ |
| B3 | اکسسوری | نیم‌ارتفاع | ۳:۴ |
| B4 | کودک | نیم‌ارتفاع | ۳:۴ |

### B1 — Women Collection

```text
Vertical 3:4 category image, elegant woman in camel wool long overcoat and silk blouse, soft beige studio #FAF6F0, bottom third darker vignette for white Persian title overlay, quiet luxury Zara Elite women collection, photorealistic
```

**نام فایل:** `bento-women.webp`

### B2 — Men Atelier

```text
Tall vertical 3:4, man in dark slate double-breasted wool blazer and cream cashmere mock-neck, architectural concrete and warm wood atelier, bottom vignette for title, elite menswear, photorealistic
```

**نام فایل:** `bento-men.webp`

### B3 — Fine Coutures (Accessories)

```text
Vertical still-life 3:4, Italian full-grain buffalo leather handbag in warm tan #a0522d with 24k gold clasp, beside suede loafers and gold aviator sunglasses on marble and sand linen, soft side light, luxury product flat composition, photorealistic
```

**نام فایل:** `bento-accessories.webp`

### B4 — Zara Kids Line

```text
Vertical 3:4 lifestyle, cheerful child 6–8 years in soft pastel organic linen shirt (sky blue) and light paper-bag jeans, airy cream room with natural light, gentle quiet-luxury kids fashion (not cartoonish), soft pastel organic palette, photorealistic
```

**نام فایل:** `bento-kids.webp`

---

## 7. پرامپت لوک‌بوک

**کامپوننت:** `src/components/Lookbook.tsx`  
**نسبت کارت:** `aspect-[3/4]` · عرض تقریبی ۳۱۰–۴۸۰px

### L1 — Nordic Urbanity · استایل خیابانی پاییزه کپنهاگ

**تگ رنگ:** بژ شنی و پشم طبیعی

```text
Portrait 3:4 street editorial, woman in sandy beige felt wool coat and classic black beret, Copenhagen autumn cobblestone, foggy soft light, Nordic quiet luxury, natural wool texture, photorealistic
```

**نام فایل:** `lookbook-01-nordic.webp`

### L2 — Italian Couture · کت‌وشلوار دوخت لامینیت ایتالیا

**تگ رنگ:** سرمه‌ای زغالی با تودوزی سیلک

```text
Portrait 3:4, man in charcoal-navy laminated tailored suit with silk lining flash at cuff, Milan atelier with measuring tapes softly blurred, precise shoulder construction, Italian couture mood, photorealistic
```

**نام فایل:** `lookbook-02-italian.webp`

### L3 — Pure Silk Series · ابریشم خام و مینمال

**تگ رنگ:** شیری صدف ارگانیک

```text
Portrait 3:4, woman in organic pearl silk minimal dress/blouse, Tokyo-inspired empty cream room, soft window light, no jewelry excess, absolute quiet luxury, photorealistic
```

**نام فایل:** `lookbook-03-silk.webp`

### L4 — Florentine Footwear · بوت چرم بوفالو فلورانس

**تگ رنگ:** شکلاتی وینتیج  
> نکته: در کد فعلی با L1 یک فایل مشترک دارد؛ باید تصویر جدا باشد.

```text
Portrait 3:4 product-editorial, vintage chocolate buffalo leather combat ankle boots with wooden 4cm heel and waxed sole, Florence cobblestone and soft studio rim light, close-medium shot focusing on boots and lower silhouette, rich brown leather grain, photorealistic luxury footwear
```

**نام فایل:** `lookbook-04-boots.webp`

---

## 8. پرامپت گالری ادیتوریال

**کامپوننت:** `src/components/GalleriesPage.tsx`  
**چیدمان:** تصویر اصلی `aspect-[4/5]` + تصویر ثانویه هم‌پوشان `aspect-[3/4]` · لایتبکس همان فایل را بزرگ می‌کند

### Spread ED1 — سکوت مجلل · کالکشن صامت بژ

**CTA دسته:** women

**G1a — Main (4:5)**

```text
Editorial 4:5, extreme fabric study of camel merino wool overcoat draped over beige linen, earthy beige and chocolate textures, soft diffused light, tactile quiet luxury, no text, photorealistic
```

**نام فایل:** `gallery-ed1-main.webp`

**G1b — Secondary (3:4)**

```text
Portrait 3:4, woman half-profile in heavy camel wool coat, sand and taupe palette, soft shadow, matching beige silence collection, photorealistic
```

**نام فایل:** `gallery-ed1-secondary.webp`

---

### Spread ED2 — میراث کوک‌زنان · دقت میلی‌متری

**CTA دسته:** men

**G2a — Main (4:5)**

```text
Editorial 4:5, close detail of double-breasted wool coat lapel geometry, hand-stitched seams, British 1970s inspired tailoring, charcoal and coffee tones, macro fabric weave, photorealistic
```

**نام فایل:** `gallery-ed2-main.webp`

**G2b — Secondary (3:4)**

```text
Portrait 3:4, man adjusting tailored trench collar in soft atelier light, precise silhouette, heritage menswear editorial, photorealistic
```

**نام فایل:** `gallery-ed2-secondary.webp`

---

### Spread ED3 — اکسسوری‌های دست‌باف · جزئیات تعیین‌کننده

**CTA دسته:** accessories

**G3a — Main (4:5)**

```text
Editorial 4:5 still-life, grained buffalo leather shoulder bag with polished gold hardware on sand linen, warm tan and burgundy accents, luxury leather craftsmanship, photorealistic
```

**نام فایل:** `gallery-ed3-main.webp`

**G3b — Secondary (3:4)**

```text
Portrait 3:4 detail, hands holding suede loafers and gold clasp bag against cream marble, whispering accessories aesthetic, photorealistic
```

**نام فایل:** `gallery-ed3-secondary.webp`

---

## 9. پرامپت بنر کالکشن‌ها (اختیاری)

**منبع داده:** `collections` در `src/mockData.ts`  
**وضعیت:** فیلد `bannerImage` تعریف شده ولی در UI فعلی رندر نمی‌شود. در صورت اتصال UI، نسبت ۱۶:۹ پیشنهاد می‌شود.

### C1 — پاییز و زمستان گزیده ۲۰۲۶ · Autumn Minimal

```text
Wide 16:9 collection banner, modern curved silhouette of camel wool overcoat against ivory #FAF6F0 architectural backdrop, intersection of classic form and modern curve, quiet luxury autumn winter 2026 campaign, soft natural light, photorealistic, no text
```

**نام فایل:** `collection-c1-autumn.webp`

### C2 — سیلوئت مردانه آوانگارد · Elite Tailoring

```text
Wide 16:9 collection banner, hand-sewn charcoal wool coat and soft cashmere layer in Milan atelier, calm elite tailoring series mood, warm wood and cream tones, photorealistic, no text
```

**نام فایل:** `collection-c2-tailoring.webp`

### C3 — اکسسوری‌های فصلی · Luxe Accoutrements

```text
Wide 16:9 still-life banner, curated set of suede loafers, hand-painted silk scarf, and natural leather handbag on sand linen, luxe accoutrements, soft side light, photorealistic, no text
```

**نام فایل:** `collection-c3-accessories.webp`

---

## 10. پرامپت محصولات

**مصرف‌کننده:** `ProductCard` · `ProductDetailPage` · `QuickViewModal` · `CartDrawer` · Wishlist در `App.tsx`  
**نسبت اصلی:** ۳:۴ · رزولوشن پیشنهادی ۱۲۰۰×۱۶۰۰

### قالب پایه کاتالوگ

```text
E-commerce catalog photo, vertical 3:4, [PRODUCT + MATERIAL + COLOR HEX], soft diffused studio light on warm ivory backdrop #FAF6F0, sharp fabric/leather texture, centered subject with breathing room, quiet luxury ZARA ELITE lookbook grade, no mannequin plastic shine, no logos, no text, photorealistic commercial fashion photography
```

### قالب فریم‌های ۳۶۰° (فقط p1 و p2 در دیتا فعلی)

```text
Same outfit and model, identical lighting and backdrop, camera orbit angles: front, 45° right, back, 45° left — consistent color and pose for 360 product viewer
```

---

### جدول پرامپت محصول

| ID | نام انگلیسی | پرامپت اختصاصی |
|----|-------------|----------------|
| **p1** | Classic Belted Trench Coat | `E-commerce catalog 3:4, woman wearing long classic belted trench coat in sandy beige #d2b48c, English collar, waterproof organic cotton blend fabric texture visible, adjustable belt, deep side pockets, soft ivory studio #FAF6F0, quiet luxury, photorealistic` |
| **p2** | Double-Breasted Wool Blazer | `E-commerce catalog 3:4, man in dark slate #2c3e50 double-breasted four-button wool blazer, 80% merino 20% cashmere, elongated lapel, Italian tailored fit, warm atelier window light, ivory backdrop, photorealistic` |
| **p3** | Tie-Neck Silk Blouse | `E-commerce catalog 3:4, woman in pearl-ivory #f5f5f0 mulberry silk tie-neck blouse, long cuffed sleeves, delicate silk sheen, soft cream studio, quiet luxury, photorealistic` |
| **p4** | Cable-Knit Cashmere Mock Neck | `E-commerce catalog 3:4, man in coffee-cream #c2b280 cable-knit cashmere mock-neck sweater, clear raised geometric knit texture, no pilling, neutral warm studio, photorealistic` |
| **p5** | Grained Leather Handbag | `Product still-life 3:4, Italian full-grain buffalo leather shoulder handbag in warm tan #a0522d, 24k gold clasp, suede lining hint, marble and sand linen surface, soft side light, photorealistic` |
| **p6** | Premium Woolen Long Overcoat | `E-commerce catalog 3:4, woman in camel merino #b38b6d long wool overcoat, blazer collar, back vent, winter quiet luxury silhouette, ivory studio, photorealistic` |
| **p7** | Avant-Garde Gold Aviator | `Macro product 3:4, gold-plated titanium aviator sunglasses with brown polarized UV400 lenses, cream marble surface, soft reflection, luxury eyewear, photorealistic` |
| **p8** | Slim Fit Leather Cafe Racer | `E-commerce catalog 3:4, man in mega-black #080808 slim sheep-leather cafe racer jacket, brass zippers, rich leather grain, soft studio light, photorealistic` |
| **p9** | Kids Linen Casual Shirt | `E-commerce catalog 3:4, child 6–8 wearing sky-blue #87ceeb organic cotton-linen casual shirt, soft natural light, cream room, gentle non-cartoon kids fashion, photorealistic` |
| **p10** | Girls Pink Waterproof Raincoat | `E-commerce catalog 3:4, girl in cherry-pink #e30b5d hooded waterproof raincoat, smooth recycled polyester, subtle reflective tape, soft cloudy outdoor light, photorealistic` |
| **p11** | Girls Floral Linen Overall | `E-commerce catalog 3:4, girl in wild-straw #eedc82 floral linen overall with hand embroidery on chest pocket, adjustable straps, spring soft light, photorealistic` |
| **p12** | Hand-Painted Silk Scarf | `Product still-life 3:4, 16-momme satin silk scarf with avant-garde miniature motifs in purple and turquoise, elegant silk folds on pale stone, photorealistic` |
| **p13** | Women Linen Blazer Jacket | `E-commerce catalog 3:4, woman in cafe-latte #d0bfa7 single-button Belgian linen blazer, breathable summer texture, soft ivory studio, photorealistic` |
| **p14** | Handmade Suede Loafers | `Product 3:4 three-quarter angle, handmade Italian cow-suede loafers in Khatai chocolate #8b5a2b, leather insole, sand linen backdrop, soft side light, photorealistic` |
| **p15** | Organic Cuban Collar Shirt | `E-commerce catalog 3:4, man in pine-green #2e8b57 100% Indian linen Cuban collar shirt, mother-of-pearl buttons, relaxed luxury casual, ivory studio, photorealistic` |
| **p16** | Oversized Ribbed Boat-Neck Sweater | `E-commerce catalog 3:4, woman in oversized mustard-gold #ffdb58 ribbed boat-neck sweater, clear rib knit, soft autumn window light, photorealistic` |
| **p17** | Leather Combat Ankle Boots | `Product editorial 3:4, vintage brown #5c4033 buffalo leather combat ankle boots, 4cm wood heel, nickel side zip, beeswax waterproof finish, rich grain, photorealistic` |
| **p18** | Wool Tailored Pleated Trousers | `E-commerce catalog 3:4 lower body, charcoal #36454f English wool pleated tailored trousers, clean crease, paired with brown leather shoes, ivory studio, photorealistic` |
| **p19** | Kids Linen Fanny Pack | `Product 3:4, kids lemon-straw #f4f0db linen fanny pack with delicate embroidery, organic cotton body, soft cream backdrop, photorealistic` |
| **p20** | Kids Soft Paper-Bag Jeans | `E-commerce catalog 3:4, child wearing soft stonewash-blue #a0c4de paper-bag kids jeans, elastic comfort fit, airy cream studio, photorealistic` |

### زوایای اضافه پیشنهادی

| محصول | فایل‌های اضافه |
|--------|----------------|
| p1 | `product-p1-front` · `product-p1-back` · `product-p1-detail-belt` · `product-p1-45` (برای `views360`) |
| p2 | `product-p2-front` · `product-p2-45` · `product-p2-back` · `product-p2-lapel` |
| بقیه | حداقل ۱ شات جلو؛ در صورت نیاز ۱ شات جزئیات پارچه/چرم |

**نام فایل الگوی محصول:** `product-{id}-front.webp`  
مثال: `product-p1-front.webp`

---

## 11. اولویت تولید و نسبت ابعاد

### اولویت پیشنهادی

| مرحله | اقلام | تعداد |
|-------|--------|-------|
| ۱ | هیرو | ۳ |
| ۲ | بنتو | ۴ |
| ۳ | لوک‌بوک (مخصوصاً بوت L4) | ۴ |
| ۴ | گالری | ۶ |
| ۵ | محصولات اصلی | ۲۰ |
| ۶ | زوایای ۳۶۰ p1/p2 | ۸ |
| ۷ (اختیاری) | بنر کالکشن | ۳ |

**حداقل برای حذف reuse آشکار:** ≈ ۱۷ ادیتوریال + ۲۰ محصول  
**ایده‌آل کاتالوگ کامل:** ≈ ۴۰–۵۰ فایل

### نسبت ابعاد سریع

| کاربرد | نسبت |
|--------|------|
| هیرو | ۲۱:۹ یا ۱۶:۹ |
| کارت / لوک‌بوک / PDP / بنتو | ۳:۴ |
| گالری اصلی | ۴:۵ |
| گالری ثانویه | ۳:۴ |
| بنر کالکشن | ۱۶:۹ |
| سبد / wishlist | هر نسبتی (کراپ مربع) |

---

## 12. نام‌گذاری پیشنهادی فایل‌ها

```text
src/assets/images/
├── hero-01-autumn-minimal.webp
├── hero-02-elite-tailoring.webp
├── hero-03-silk-minimal.webp
├── bento-women.webp
├── bento-men.webp
├── bento-accessories.webp
├── bento-kids.webp
├── lookbook-01-nordic.webp
├── lookbook-02-italian.webp
├── lookbook-03-silk.webp
├── lookbook-04-boots.webp
├── gallery-ed1-main.webp
├── gallery-ed1-secondary.webp
├── gallery-ed2-main.webp
├── gallery-ed2-secondary.webp
├── gallery-ed3-main.webp
├── gallery-ed3-secondary.webp
├── collection-c1-autumn.webp      # optional
├── collection-c2-tailoring.webp   # optional
├── collection-c3-accessories.webp # optional
└── products/
    ├── product-p1-front.webp
    ├── product-p1-45.webp
    ├── product-p2-front.webp
    └── ...
```

پس از تولید، اتصال منطقی در کد:

1. ایمپورت فایل‌ها در `src/assets/images.ts` (یا ماژول جدا per-section)
2. جایگزینی `getImage(n)` در `HeroSection` / `BentoCategories` / `Lookbook` / `GalleriesPage`
3. به‌روزرسانی آرایه `images` / `views360` هر محصول در `src/mockData.ts`

---

## چک‌لیست کیفیت قبل از جایگزینی در پروژه

- [ ] پالت گرم nude/coffee حفظ شده (بدون کست بنفش/سبز نئون)
- [ ] بافت پارچه یا چرم در زوم خوانا است
- [ ] هیرو فضای تیره کافی در سمت چپ برای متن RTL دارد
- [ ] تصاویر بنتو/لوک‌بوک/کارت در کراپ ۳:۴ صورت یا محصول را قطع نمی‌کنند
- [ ] هیچ لوگو، واترمارک یا متن داخل فریم نیست
- [ ] گرید رنگ بین هیرو تیره و بدنه روشن سایت یکپارچه حس می‌شود
- [ ] L4 واقعاً بوت است (نه تکرار پالتو L1)
- [ ] محصولات با نام/متریال `mockData` هم‌خوان‌اند

---

*این سند فقط مرجع تولید تصویر است و به‌تنهایی فایل‌های پروژه را تغییر نمی‌دهد.*
