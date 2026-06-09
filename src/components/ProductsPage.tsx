import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, Sparkles, Shirt, Snowflake, Sun, Info, Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { Product, ColorOption } from '../types';
import { products } from '../mockData';
import ProductCard from './ProductCard';

interface ProductsPageProps {
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
  initialCategory?: 'all' | 'men' | 'women' | 'kids' | 'accessories';
  onNavigateToDetail: (product: Product) => void;
}

export default function ProductsPage({
  onQuickView,
  onToggleWishlist,
  wishlist,
  initialCategory = 'all',
  onNavigateToDetail
}: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'men' | 'women' | 'kids' | 'accessories'>(initialCategory);
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc' | 'rating'>('default');
  const [selectedTag, setSelectedTag] = useState<'all' | 'جدید' | 'ویژه' | 'پرفروش' | 'حراج'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFabricGuide, setShowFabricGuide] = useState(false);
  const [selectedFabric, setSelectedFabric] = useState<'cashmere' | 'silk' | 'linen' | 'wool'>('cashmere');

  // Filter and Sort query logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesTag = selectedTag === 'all' || p.tag === selectedTag;

      const searchLow = searchQuery.toLowerCase().trim();
      const matchesSearch = !searchLow ||
        p.name.toLowerCase().includes(searchLow) ||
        p.enName.toLowerCase().includes(searchLow) ||
        p.description.toLowerCase().includes(searchLow) ||
        (p.material && p.material.toLowerCase().includes(searchLow));

      return matchesCategory && matchesTag && matchesSearch;
    });
  }, [activeCategory, selectedTag, searchQuery]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'priceAsc') return list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    if (sortBy === 'priceDesc') return list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    if (sortBy === 'rating') return list.sort((a, b) => b.rating - a.rating);
    return list; // Default original
  }, [filteredProducts, sortBy]);

  const fabrics = {
    cashmere: {
      title: 'الیاف گران‌قیمت کشمیر (Atelier Cashmere)',
      description: 'کشمیر الیت، دست‌چین‌شده از بزهای ارتفاعات سردسیر است. الیافی با لطافت باورنکردنی و عایق گرمایی ۳ برابر پشم معمولی.',
      care: 'فقط شستشوی سرد دستی با شوینده ملایم ابریشم. هرگز با اتوی سوزان لمس نگردد. روی سطح صاف خشک شود.',
      vector: (
        <svg className="w-16 h-16 text-nude-accent" viewBox="0 0 40 40">
          <motion.path
            d="M10,20 C10,12 15,10 20,10 C25,10 30,12 30,20 C30,28 25,30 20,30 C15,30 10,28 10,20 Z"
            stroke="#A4856E" strokeWidth="1" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
          />
          <motion.path
            d="M15,20 Q20,15 25,20 Q20,25 15,20"
            stroke="#A4856E" strokeWidth="0.75" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.2 }}
          />
        </svg>
      )
    },
    silk: {
      title: 'ابریشم ۱۰۰٪ طبیعی توت (Mulberry Silk)',
      description: 'ابریشم ساتن و مومی زارا الیت با درخشش ملایم ارگانیک که عاری از هرگونه آلبومین و رنگ غیرطبیعی شیمیایی است.',
      care: 'خشکشویی ممتاز پیشنهاد می‌شود. در صورت شستشوی دستی، بدون چلاندن با آب ولرمی رو به سرد تخلیه شود.',
      vector: (
        <svg className="w-16 h-16 text-nude-accent" viewBox="0 0 40 40">
          <motion.path
            d="M5,20 Q12,5 20,20 Q28,35 35,20"
            stroke="#A4856E" strokeWidth="1" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
          />
          <motion.path
            d="M5,20 Q12,35 20,20 Q28,5 35,20"
            stroke="#A4856E" strokeWidth="0.8" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.3 }}
          />
        </svg>
      )
    },
    linen: {
      title: 'کتان و لنین بلژیکی تنفس‌پذیر (Pure Belgian Linen)',
      description: 'الیاف حاصل از گیاه کتان با ویژگی عبور دادن ماکزیمم جریان هوا، ایده‌آل برای استایل‌های بهاری و تابستانه کژوال گالری.',
      care: 'شستشو تا دما ی ۴۰ درجه بلامانع است. برای اتوکشی، لزوماً نمدار اتو شود تا چروک‌های طبیعی آن اصلاح گردد.',
      vector: (
        <svg className="w-16 h-16 text-nude-accent" viewBox="0 0 40 40">
          <motion.path
            d="M20,5 L35,20 L20,35 L5,20 Z"
            stroke="#A4856E" strokeWidth="1" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
          />
          <motion.circle
            cx="20" cy="20" r="6"
            stroke="#A4856E" strokeWidth="0.75" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.3 }}
          />
        </svg>
      )
    },
    wool: {
      title: 'پشم مرینو و فاستونی پادشاهی (Extra-Fine Merino Wool)',
      description: 'پشم تهیه شده از درجه‌یک‌ترین اصالت دام‌های پاتاگونیا و استرالیا، مقاوم در برابر بو و با ساختار طبیعی انعطاف‌پذیر.',
      care: 'دور از خیس گذاشتن طولانی. آویزان بر چوب رختی مرغوب پهن جهت حفظ فرم کلی شانه‌ها.',
      vector: (
        <svg className="w-16 h-16 text-nude-accent" viewBox="0 0 40 40">
          <motion.circle
            cx="20" cy="20" r="14"
            stroke="#A4856E" strokeWidth="1" strokeDasharray="3 3" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
          />
          <motion.path
            d="M12,20 C12,12 28,12 28,20 C28,28 12,28 12,20"
            stroke="#A4856E" strokeWidth="0.75" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8 }}
          />
        </svg>
      )
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-nude-base font-sans rtl text-right py-14 relative overflow-hidden"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.line
            x1="15%" y1="0%" x2="15%" y2="100%"
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="4 8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2 }}
          />
          <motion.line
            x1="85%" y1="0%" x2="85%" y2="100%"
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="4 8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2 }}
          />
          {/* Subtle dynamic background arc tracing luxury compass */}
          <motion.circle
            cx="85%" cy="30%" r="200"
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="2 6" fill="none"
            initial={{ pathLength: 0, rotate: -45 }}
            animate={{ pathLength: 1, rotate: 15 }}
            transition={{ duration: 3, ease: "easeOut" }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Section Headline */}
        <div className="mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3">
              <span className="text-nude-accent text-xs tracking-widest font-bold uppercase flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-nude-accent animate-spin-slow" />
                <span>EXPERIENCE HAUTE COUTURE</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-[#231911] leading-tight">
                کالکشن‌های انحصاری زارا الیت
              </h1>
              <p className="text-nude-muted text-xs sm:text-sm max-w-2xl font-light leading-relaxed">
                جستجوی کمال در تاروپود با گواهی پشم مرینوس، ابریشم ارگانیک، لنین بلژیکی و برترین ادیشن‌های چرم بوفالو. برای فیلتر کردن گالری، تب‌های زیر را کلیک کنید یا مستقیما نوع متریال را در فیلتر جستجو نمایید.
              </p>
            </div>
            
            {/* Quick action buttons like Fabric Care Guide */}
            <div>
              <button
                id="btn_fabric_guide"
                onClick={() => setShowFabricGuide(prev => !prev)}
                className="px-5 py-3 bg-[#FAF6F0] hover:bg-white border border-nude-border text-nude-dark hover:text-nude-accent rounded-sm text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Info className="h-4 w-4" />
                <span>راهنمای لمسی و مراقبت از پارچه‌ها</span>
              </button>
            </div>
          </div>
        </div>

        {/* FABRIC GUIDE ACCORDION DRAMATIC PANEL */}
        <AnimatePresence>
          {showFabricGuide && (
            <motion.div
              id="fabric_guide_panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 overflow-hidden border border-nude-border bg-[#FAF6F0] p-6 sm:p-8 rounded-sm text-right relative shadow-sm"
            >
              {/* Dynamic corner markings drafting */}
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 1,4 L 1,1 L 4,1" stroke="#A4856E" strokeWidth="0.5" fill="none" />
                  <path d="M 99,96 L 99,99 L 96,99" stroke="#A4856E" strokeWidth="0.5" fill="none" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-nude-dark mb-6 flex items-center justify-start gap-2 border-b border-nude-border pb-3">
                <Shirt className="h-5 w-5 text-nude-accent" />
                <span>شناسنامه و راهنمای البسه لوکس آتلیه</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Tabs selection column */}
                <div className="md:col-span-1 flex flex-col gap-2">
                  {[
                    { id: 'cashmere', label: 'بافت کشمیر الیت' },
                    { id: 'silk', label: 'ابریشم طبیعی' },
                    { id: 'linen', label: 'لنین صد درصد بلژیک' },
                    { id: 'wool', label: 'پشم مرینو پاتاگونیا' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFabric(f.id as any)}
                      className={`text-right p-3 rounded-sm text-xs font-bold transition duration-300 border cursor-pointer ${
                        selectedFabric === f.id
                          ? 'bg-[#19130F] text-white border-[#19130F]'
                          : 'bg-white hover:border-[#19130F]/40 border-nude-border text-nude-dark'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Tab content result display */}
                <div className="md:col-span-3 bg-white p-6 border border-nude-border/80 flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6 relative">
                  
                  <div className="space-y-4 flex-grow">
                    <h4 className="text-base font-bold text-nude-dark">{fabrics[selectedFabric].title}</h4>
                    <p className="text-xs text-nude-muted leading-relaxed font-light">{fabrics[selectedFabric].description}</p>
                    
                    <div className="bg-[#FAF6F0] p-4 rounded-sm border-r-4 border-nude-accent">
                      <p className="text-[11px] font-bold text-[#231911] mr-1 mb-1">دستورالعمل اتو و شستشو:</p>
                      <p className="text-[11px] text-nude-muted font-light leading-relaxed mr-1">{fabrics[selectedFabric].care}</p>
                    </div>
                  </div>

                  {/* Aesthetic Vector drawing alignment */}
                  <div className="shrink-0 p-3 bg-nude-panel border border-nude-border rounded">
                    {fabrics[selectedFabric].vector}
                  </div>

                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* ADVANCED CATEGORY NAVIGATION HEADER TABS */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 border-b border-nude-border/75 pb-6 mb-10 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'all', label: 'تمامی آثار الیت' },
            { id: 'women', label: 'لاین زنانه' },
            { id: 'men', label: 'لاین مردانه' },
            { id: 'kids', label: 'لاین بچگانه طبیعی' },
            { id: 'accessories', label: 'اکسسوری، کیف و کفش' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-3 text-xs tracking-wide font-extrabold rounded-sm transition-all duration-300 border cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#19130F] text-[#FAF6F0] border-[#19130F] shadow-md shadow-[#19130F]/15'
                  : 'bg-[#FAF6F0] text-nude-dark border-nude-border hover:border-nude-accent hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* CONTROL FILTERS BAR */}
        <div className="bg-[#FAF6F0] border border-nude-border p-4 rounded-sm mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-xs">
          
          {/* Subtags selections (Takes 5 cols) */}
          <div className="lg:col-span-6 flex flex-wrap items-center gap-2">
            <span className="text-nude-muted font-bold ml-2 shrink-0 flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-nude-accent" />
              <span>فیلتر فرعی فصلی:</span>
            </span>

            {[
              { label: 'همه', value: 'all' as const },
              { label: 'تازه رسیده‌ها ✨', value: 'جدید' as const },
              { label: 'سفارشی ویژه 🌟', value: 'ویژه' as const },
              { label: 'پرفروش‌ترین مودی 🔥', value: 'پرفروش' as const },
              { label: 'آفرهای فصلی 🏷️', value: 'حراج' as const }
            ].map((tag) => (
              <button
                key={tag.value}
                onClick={() => setSelectedTag(tag.value)}
                className={`px-3 py-2 border rounded-sm font-bold cursor-pointer transition ${
                  selectedTag === tag.value
                    ? 'bg-nude-accent text-white border-nude-accent shadow-sm'
                    : 'bg-white border-nude-border text-nude-dark hover:border-nude-accent'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Search box (Takes 3 cols) */}
          <div className="lg:col-span-3">
            <input
              type="text"
              placeholder="جستجوی متریال یا نام..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-nude-border rounded-sm p-2.5 text-xs focus:outline-none focus:border-nude-accent text-right"
            />
          </div>

          {/* Sort selection (Takes 3 cols) */}
          <div className="lg:col-span-3 flex items-center gap-2 justify-end">
            <span className="text-nude-muted font-bold whitespace-nowrap">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-nude-border rounded-sm p-2.5 text-xs text-nude-dark focus:outline-none focus:border-nude-accent cursor-pointer w-full"
            >
              <option value="default">پیش‌فرض ژورنال</option>
              <option value="priceAsc">قیمت: ارزان به گران</option>
              <option value="priceDesc">قیمت: گران به ارزان</option>
              <option value="rating">امتیاز خریداران</option>
            </select>
          </div>

        </div>

        {/* RESULTS STATS */}
        <div className="mb-8 flex justify-between items-center text-xs text-nude-muted">
          <span>یافت شده: <strong>{sortedProducts.length}</strong> لباس متمایز</span>
          {(searchQuery || selectedTag !== 'all' || activeCategory !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('all');
                setActiveCategory('all');
              }}
              className="text-nude-accent hover:underline font-bold"
            >
              بازنشانی فیلترها و نمایش کل البسه
            </button>
          )}
        </div>

        {/* PRODUCTS GRID SYSTEM */}
        <AnimatePresence mode="popLayout">
          {sortedProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center space-y-4"
            >
              <Shirt className="h-12 w-12 text-nude-accent/40 mx-auto" />
              <p className="text-nude-muted text-base font-light">هیچ محصولی با فیلترهای کنونی همخوانی ندارد.</p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSelectedTag('all');
                  setSearchQuery('');
                }}
                className="px-6 py-3 bg-nude-accent hover:bg-nude-hover text-white rounded-sm text-xs font-bold transition cursor-pointer"
              >
                بازنشانی و نمایش کل ۲۰ البسه ژورنال
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
            >
              {sortedProducts.map((p) => (
                <div key={p.id} className="relative group/card flex flex-col justify-between">
                  <ProductCard
                    product={p}
                    onQuickView={onQuickView}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlist.some(item => item.id === p.id)}
                  />
                  {/* Additional interactive button to enter the dedicated Single Product Detail Page */}
                  <div className="mt-3 px-1">
                    <button
                      onClick={() => onNavigateToDetail(p)}
                      className="w-full py-2 bg-nude-panel group-hover/card:bg-white hover:!bg-[#19130F] hover:!text-[#FAF6F0] border border-nude-border/80 text-nude-dark font-extrabold text-[11px] rounded-sm transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>مشاهده صفحه انفرادی و بررسی ۳۶۰°</span>
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
