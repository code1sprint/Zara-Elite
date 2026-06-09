import { Product, Collection } from './types';
import { getImage } from './assets/images';

// Let's define the products list
export const products: Product[] = [
  {
    id: 'p1',
    name: 'بارانی کلاسیک کمربنددار الیت',
    enName: 'Classic Belted Trench Coat',
    description: 'بارانی بلند با پارچه ضدآب مرغوب، طراحی دو دکمه کلاسیک یقه‌انگلیسی، کمربند قابل تنظیم و جیب‌های عمیق کناری. یک انتخاب بی‌زمان برای روزهای بارانی پاییز و بهار.',
    price: 3850000,
    discountPrice: 3200000,
    category: 'women',
    images: [
      getImage(0),
      getImage(1),
      getImage(2)
    ],
    views360: [
      getImage(0),
      getImage(1),
      getImage(2),
      getImage(3)
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'بژ شنی', value: '#d2b48c' },
      { name: 'مشکی زغالی', value: '#1a1a1a' },
      { name: 'سبز زیتونی', value: '#556b2f' }
    ],
    rating: 4.8,
    tag: 'ویژه',
    inStock: true,
    designerNotes: 'این بارانی با سیلوئت بلند طراحی شده تا به شما قامتی کشیده بدهد و به راحتی با شلوار جین یا پیراهن‌های رسمی ست شود.',
    material: '۶۵٪ کتان ارگانیک، ۳۵٪ پلی‌استر ضدآب'
  },
  {
    id: 'p2',
    name: 'کت پشمی دبل برست مردانه زارا الیت',
    enName: 'Double-Breasted Wool Blazer',
    description: 'کت مردانه چهار دکمه با یقه برگردان کشیده و دوخت تمام لوکس ارگونومیک. پارچه صد درصد پشمی ایتالیایی گرم و در عین حال سبک.',
    price: 4950000,
    category: 'men',
    images: [
      getImage(1),
      getImage(2)
    ],
    views360: [
      getImage(1),
      getImage(2),
      getImage(0),
      getImage(1)
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'کبوتری تیره', value: '#2c3e50' },
      { name: 'مشکی زغالی', value: '#111111' },
      { name: 'شکلاتی متالیک', value: '#4a3b32' }
    ],
    rating: 4.9,
    tag: 'جدید',
    inStock: true,
    designerNotes: 'یقه‌های کشیده و برش ظریف آن استایل اسپرت-لوکس فوق‌العاده‌ای به شما می‌بخشد.',
    material: '۸۰٪ پشم ظریف مرینو، ۲۰٪ پشم ترمه کشمیر'
  },
  {
    id: 'p3',
    name: 'شومیز سیلک یقه کراواتی زنانه',
    enName: 'Tie-Neck Silk Blouse',
    description: 'شومیز ظریف از ابریشم ۱۰۰٪ طبیعی با آستین مچی بلند و کراوات یقه‌ای زیبا. گزینه‌ای درخشان برای مهمانی‌ها و جلسات اداری مدرن.',
    price: 2600000,
    discountPrice: 2100000,
    category: 'women',
    images: [
      getImage(2),
      getImage(3)
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'شیری صدفی', value: '#f5f5f0' },
      { name: 'سبز زمردی', value: '#0f52ba' },
      { name: 'صورتی ملایم', value: '#ffc0cb' }
    ],
    rating: 4.7,
    tag: 'پرفروش',
    inStock: true,
    material: '۱۰۰٪ ابریشم توت طبیعی (Mulberry Silk)'
  },
  {
    id: 'p4',
    name: 'پلیور یقه اسکی بافت طناب بافت کشمیر',
    enName: 'Cable-Knit Cashmere Mock Neck',
    description: 'یک بافت ظریف و فوق‌العاده نرم با بافت برجسته هندسی سنتی. تولید شده از عالی‌ترین الیاف کشمیر بدون پرزدهی.',
    price: 3400000,
    category: 'men',
    images: [
      getImage(3),
      getImage(1)
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'کرم نسکافه‌ای', value: '#c2b280' },
      { name: 'سفید استخوانی', value: '#fcfcfc' },
      { name: 'سورمه‌ای', value: '#0a1128' }
    ],
    rating: 4.6,
    tag: 'جدید',
    inStock: true,
    material: '۷۰٪ کشمیر خالص، ۳۰٪ پشم گوسفند جوان مرینو'
  },
  {
    id: 'p5',
    name: 'کیف دستی چرم گرین بوفالو ساخت ایتالیا',
    enName: 'Grained Leather Handbag',
    description: 'کیف مجلل دوشی زنانه از چرم دباغی‌شده طبیعی با قفل آبکاری طلای ۲۴ عیار. دارای بند بلند چرمی و آستر جیر داخلی.',
    price: 5200000,
    discountPrice: 4700000,
    category: 'accessories',
    images: [
      getImage(0),
      getImage(1)
    ],
    sizes: ['تک سایز'],
    colors: [
      { name: 'قهوه‌ای برنزه', value: '#a0522d' },
      { name: 'مشکی شب', value: '#121212' },
      { name: 'شرابی زرشکی', value: '#800020' }
    ],
    rating: 4.9,
    tag: 'ویژه',
    inStock: true,
    material: 'چرم ۱۰۰٪ صد درصد گاو دانه کامل (Full Grain)'
  },
  {
    id: 'p6',
    name: 'پالتو فتر پشمی زنانه لانگ لاین',
    enName: 'Premium Woolen Long Overcoat',
    description: 'پالتوی زمستانی دو دکمه با یقه برگردان بلیزر طویل و چاک پشت. گرمای مناسب بدون احساس سنگینی اضافی.',
    price: 4600000,
    category: 'women',
    images: [
      getImage(3),
      getImage(2)
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'شتر مرینوس', value: '#b38b6d' },
      { name: 'طوسی ملانژ', value: '#808080' }
    ],
    rating: 4.9,
    tag: 'حراج',
    inStock: true,
    material: '۸۵٪ پشم، ۱۵٪ نایلون آلی'
  },
  {
    id: 'p7',
    name: 'عینک آفتابی آوانگارد فریم فلزی طلایی',
    enName: 'Avant-Garde Gold Aviator',
    description: 'عینک آفتابی با محافظ هولوگرافیک فرابنفش UV400 و شیشه‌های ضد خش قطبی شده (Polarized). فوق‌العاده ارگونومیک.',
    price: 1900000,
    category: 'accessories',
    images: [
      getImage(3)
    ],
    sizes: ['بدون سایز'],
    colors: [
      { name: 'طلایی/قهوه‌ای', value: '#d4af37' },
      { name: 'نقره‌ای/دودی', value: '#c0c0c0' }
    ],
    rating: 4.5,
    tag: 'پرفروش',
    inStock: true,
    material: 'تیتانیوم آبکاری شده طلا، عدسی‌های پلی‌کربنات های‌کلاس'
  },
  {
    id: 'p8',
    name: 'کت چرمی موتورسواری اسلیم فیت مردانه',
    enName: 'Premium Slim Fit Leather Cafe Racer',
    description: 'ساخته شده از چرم گوسفند بسیار باکیفیت و لطیف، با زیبپ‌های برنجی مارک گزینه‌ای لوکس برای بهار و پاییز.',
    price: 5800000,
    discountPrice: 4900000,
    category: 'men',
    images: [
      getImage(0)
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'مشکی مگا', value: '#080808' },
      { name: 'قهوه‌ای سوخته روستیک', value: '#3d2314' }
    ],
    rating: 4.8,
    tag: 'ویژه',
    inStock: true,
    material: '۱۰۰٪ چرم گوسفندی دست‌چین غنی‌شده'
  },
  {
    id: 'p9',
    name: 'پیراهن کنفی کژوال تابستانی بچگانه',
    enName: 'Kids Linen Casual Shirt',
    description: 'پیراهن خنک و ضدحساسیت مناسب کوکان با الیاف ۱۰۰٪ طبیعی پنبه و کتان بدون هیچگونه رنگ شیمیایی مخرب.',
    price: 1100000,
    category: 'kids',
    images: [
      getImage(1),
      getImage(2)
    ],
    sizes: ['4-6 سال', '6-8 سال', '8-10 سال'],
    colors: [
      { name: 'آبی آسمانی', value: '#87ceeb' },
      { name: 'زرد لیمویی', value: '#fff700' },
      { name: 'سفید گچی', value: '#ffffff' }
    ],
    rating: 4.4,
    tag: 'جدید',
    inStock: true,
    material: '۱۰۰٪ پنبه کتان الیاف طبیعی شستشو داده شده'
  },
  {
    id: 'p10',
    name: 'بارانی صورتی نایلونی ضدآب دخترانه',
    enName: 'Girls Pink Waterproof Raincoat',
    description: 'بارانی شاد اسپرت کلاه‌دار با زیپ روان نوار شبرنگ برای محافظت بهتر کوچولوها در غروب‌های ابری پاییزی.',
    price: 1350000,
    discountPrice: 1150000,
    category: 'kids',
    images: [
      getImage(1)
    ],
    sizes: ['4-6 سال', '6-8 سال', '8-10 سال'],
    colors: [
      { name: 'صورتی گیلاسی', value: '#e30b5d' },
      { name: 'زرد آفتابی', value: '#ffd700' }
    ],
    rating: 4.7,
    tag: 'حراج',
    inStock: true,
    material: '۱۰۰٪ پلی‌استر بازیافتی ضدآب با روکش تفلونی محافظ'
  },
  {
    id: 'p11',
    name: 'اورال نخی گل‌دار بهاری دخترانه ویژه',
    enName: 'Girls Floral Linen Overall',
    description: 'سایز متناسب با راحتی عبور هوا، بسیار شیک با بند شونه قابل تنظیم به همراه گلدوزی دستی روی جیب سینه.',
    price: 1250000,
    category: 'kids',
    images: [
      getImage(3)
    ],
    sizes: ['3-5 سال', '5-7 سال', '7-9 سال'],
    colors: [
      { name: 'کاهی وحشی', value: '#eedc82' },
      { name: 'رز مینیاتوری', value: '#ff9899' }
    ],
    rating: 4.6,
    tag: 'جدید',
    inStock: true,
    material: '۱۰۰٪ کتان پنبه نرم ارگانیک شسته شده'
  },
  {
    id: 'p12',
    name: 'شال گردن ابریشمی نقاشی دستی مینیاتور',
    enName: 'Hand-Painted Silk Scarf',
    description: 'یکی از تک‌ترین کارهای گالری زارا الیت، نقوش آوانگارد دستی کشیده شده روی مرغوب‌ترین ابریشم چین.',
    price: 2400000,
    category: 'accessories',
    images: [
      getImage(0)
    ],
    sizes: ['فری سایز'],
    colors: [
      { name: 'ترکیبی ارغوانی/فیروزه', value: '#4b0082' },
      { name: 'آجری کویری', value: '#d27d2d' }
    ],
    rating: 4.9,
    tag: 'پرفروش',
    inStock: true,
    material: '۱۰۰٪ ابریشم ساتن ۱۶‌مومی ممتاز'
  },
  {
    id: 'p13',
    name: 'کت بلیزر لنین کژوال تیره زنانه',
    enName: 'Women Linen Blazer Jacket',
    description: 'کت تک دکمه‌ای اسپرت ایده‌آل برای استایل بهاری و تابستانی خنک بدون شق‌ورق شدن بیش از حد.',
    price: 2900000,
    discountPrice: 2450000,
    category: 'women',
    images: [
      getImage(1)
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'کافه‌ لاته', value: '#d0bfa7' },
      { name: 'شکلاتی پررنگ', value: '#3e2723' },
      { name: 'شیری خامه‌ای', value: '#fffdd0' }
    ],
    rating: 4.5,
    tag: 'حراج',
    inStock: true,
    material: '۷۰٪ الیاف درجه یک کتان لنین بلژیکی، ۳۰٪ ویسکوز ابریشمی'
  },
  {
    id: 'p14',
    name: 'کفش لوفر جیر دست‌دوز کالج زارا',
    enName: 'Handmade Suede Loafers',
    description: 'لوفر لوکس فوق‌العاده راحت با کفی تمام چرم ضد تعرق و فرم پاخور استثنایی کاملا همرنگ و ست با البسه خاکی بژ و شتری.',
    price: 3600000,
    category: 'accessories',
    images: [
      getImage(2)
    ],
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { name: 'شکلاتی ختایی', value: '#8b5a2b' },
      { name: 'خاکستری سرد ملانژ', value: '#708090' }
    ],
    rating: 4.8,
    tag: 'پرفروش',
    inStock: true,
    material: 'چرم گاوی اصل ایتالیا با کفی ویسکو الاستیک طبی'
  },
  {
    id: 'p15',
    name: 'پیراهن ارگانیک کژوال استریت یقه کوبایی',
    enName: 'Organic Cuban Collar Shirt',
    description: 'پیراهن خنک گشاد مردانه با الیاف کتان صد درصد طبیعی که فرم ایستایی فوق‌العاده‌ای به بالاتنه می‌دهد.',
    price: 1850000,
    category: 'men',
    images: [
      getImage(1)
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'سبز کاجی روشن', value: '#2e8b57' },
      { name: 'صدفی براق', value: '#fffafd' }
    ],
    rating: 4.4,
    tag: 'جدید',
    inStock: true,
    material: 'کتان ۱۰۰٪ هندی دست بافت با دکمه‌های پوسته مرواریدی اصل'
  },
  {
    id: 'p16',
    name: 'پلیور بافت گشاد یقه‌قایقی الیت زنانه',
    enName: 'Oversized Ribbed Boat-Neck Sweater',
    description: 'بافت زیبا با کاموای ترک بدون گره افتادن مناسب استایل روزمره خانگی و دیت‌های پاییزه عالی.',
    price: 2150000,
    category: 'women',
    images: [
      getImage(2)
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'خردلی طلایی', value: '#ffdb58' },
      { name: 'یاسی پودری', value: '#db7093' }
    ],
    rating: 4.7,
    tag: 'پرفروش',
    inStock: true,
    material: '۶۰٪ نخ تاف آلی، ۴۰٪ پشم موهر لوکس پاتاگونیا'
  },
  {
    id: 'p17',
    name: 'بوت ساق‌دار زیپ‌بغل گاو کثیف زنانه',
    enName: 'Leather Combat Ankle Boots',
    description: 'بوت سبک راک زیگ زاگ با پاشنه چوبی چهار سانتی محکم و زیپ روان فلزی آبکاری نیکل ضدزنگ.',
    price: 4300000,
    discountPrice: 3800000,
    category: 'accessories',
    images: [
      getImage(3)
    ],
    sizes: ['36', '37', '38', '39', '40'],
    colors: [
      { name: 'قهوه‌ای وینتیج', value: '#5c4033' },
      { name: 'مشکی نیمه‌مات', value: '#0f0f10' }
    ],
    rating: 4.9,
    tag: 'ویژه',
    inStock: true,
    material: 'چرم پوست بوفالو با روکش واکس زنبور عسل آبگریز'
  },
  {
    id: 'p18',
    name: 'شلوار پارچه‌ای پلیسه‌دار فاستونی والوا',
    enName: 'Wool Tailored Pleated Trousers',
    description: 'شلوار کلاسیک با قد کار کات‌شده، ست بی‌نقص برای جلیقه‌ها و کت‌های لوکس تیره رنگ.',
    price: 1950000,
    category: 'men',
    images: [
      getImage(0)
    ],
    sizes: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'طوسی تیره ذغالی', value: '#36454f' },
      { name: 'سورمه‌ای بلک‌بریز', value: '#000080' }
    ],
    rating: 4.6,
    tag: 'جدید',
    inStock: true,
    material: '۷۰٪ فاستونی پشمی انگلیسی، ۳۰٪ ابریشم مصنوعی هولار'
  },
  {
    id: 'p19',
    name: 'کیف کمری کتان ماجراجویی بچگانه',
    enName: 'Kids Linen Fanny Pack',
    description: 'کیف دوست‌داشتنی سبک با تصویر گلدوزی‌شده ظریف برای حمل اکسسوری‌ها و لوازم نقاشی کودکان دلبندتان.',
    price: 750000,
    category: 'accessories',
    images: [
      getImage(1)
    ],
    sizes: ['ک تک سایز'],
    colors: [
      { name: 'کاهی لیمویی', value: '#f4f0db' },
      { name: 'سبز پسته وحشی', value: '#93c572' }
    ],
    rating: 4.3,
    tag: 'جدید',
    inStock: true,
    material: 'آستر کتان متراکم، بدنه پنبه ارگانیک بسیار لطیف'
  },
  {
    id: 'p20',
    name: 'شلوار جین کاغذی راحتی بنددار بچگانه',
    enName: 'Kids Soft Paper-Bag Jeans',
    description: 'شلوارجین فوق‌العاده نرم با تنخور گشاد کشی آزاد که مانع هیچ‌گونه حرکات پرانرژی بازی بچه‌ها نمی‌شود.',
    price: 1250000,
    discountPrice: 950000,
    category: 'kids',
    images: [
      getImage(3)
    ],
    sizes: ['4-6 سال', '6-8 سال', '8-10 سال'],
    colors: [
      { name: 'آبی جینی سنگ‌شور بلچ', value: '#a0c4de' },
      { name: 'جین زغالی ملایم', value: '#4f4f4f' }
    ],
    rating: 4.8,
    tag: 'حراج',
    inStock: true,
    material: '۹۸٪ پنبه نرم تنفس‌پذیر، ۲٪ اسپندکس نرم فرانسوی'
  }
];

// Collections for looking book / horizontal layouts
export const collections: Collection[] = [
  {
    id: 'c1',
    title: 'کالکشن پاییز و زمستان گزیده ۲۰۲۶',
    subtitle: 'انحنای مدرن در تلاقی با فرم‌های اصیل کلاسیک',
    tagline: 'ZARA Elite Autumn Minimal',
    bannerImage: getImage(2)
  },
  {
    id: 'c2',
    title: 'سیلوئت مردانه آوانگارد مدرن شهری',
    subtitle: 'آرامش کشمیر با کت پشمی تمام دست‌دوز ساخت دست استادکاران',
    tagline: 'Elite Tailoring Series',
    bannerImage: getImage(1)
  },
  {
    id: 'c3',
    title: 'اکسسوری‌های دست‌چین گران قیمت فصلی',
    subtitle: 'ست از کالج‌های جیر ممتاز، شال‌های سیلک و کیف چرم طبیعی',
    tagline: 'Luxe Accoutrements',
    bannerImage: getImage(1)
  }
];
