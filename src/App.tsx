import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  SlidersHorizontal, 
  MapPin, 
  Mail, 
  Instagram, 
  PhoneCall, 
  Clock, 
  RotateCcw, 
  ThumbsUp, 
  Heart, 
  X, 
  ShoppingBag,
  ArrowUp
} from 'lucide-react';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BentoCategories from './components/BentoCategories';
import Lookbook from './components/Lookbook';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import { useSmoothScroll } from './components/SmoothScrollProvider';

import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import GalleriesPage from './components/GalleriesPage';
import ContactPage from './components/ContactPage';

import { products } from './mockData';
import { Product, CartItem, ColorOption } from './types';
import { formatPrice } from './utils/formatPrice';

export default function App() {
  const { scrollTo, stop, start, refresh } = useSmoothScroll();
  const [activePage, setActivePage] = useState<'home' | 'products' | 'galleries' | 'contact' | 'product-detail'>('home');
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'men' | 'women' | 'kids' | 'accessories'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  // Drawer visibility states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  
  // Sorting & Filtering variables
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc' | 'rating'>('default');
  const [selectedTag, setSelectedTag] = useState<'all' | 'جدید' | 'ویژه' | 'پرفروش' | 'حراج'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Custom cursor state (for optional visual flair requested)
  const [enableCursor, setEnableCursor] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  // References for smooth scroll
  const productsSectionRef = useRef<HTMLDivElement>(null);

  // Track cursor coordinates
  useEffect(() => {
    if (!enableCursor) return;
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHoveringClickable(true);
      } else {
        setIsHoveringClickable(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enableCursor]);

  // Load initial cart dummy items for richer initial UX representation
  useEffect(() => {
    // Inject 2 luxury matching pieces so the cart reflects ZARA boutique contents instantly
    const initialTrench = products.find(p => p.id === 'p1');
    const initialBlazer = products.find(p => p.id === 'p2');
    
    if (initialTrench && initialBlazer) {
      setCart([
        {
          product: initialTrench,
          selectedSize: 'M',
          selectedColor: initialTrench.colors[0],
          quantity: 1
        },
        {
          product: initialBlazer,
          selectedSize: 'L',
          selectedColor: initialBlazer.colors[0],
          quantity: 1
        }
      ]);
    }
  }, []);

  const scrollToTop = () => scrollTo(0);

  const handleExploreClick = () => {
    setActivePage('products');
    scrollToTop();
  };

  // Pause Lenis while overlays trap focus / body scroll
  useEffect(() => {
    const locked = isCartOpen || isWishlistOpen || !!quickViewProduct;
    if (locked) stop();
    else start();
  }, [isCartOpen, isWishlistOpen, quickViewProduct, stop, start]);

  // Recalculate Lenis + ScrollTrigger after page/content swaps
  useEffect(() => {
    const id = requestAnimationFrame(() => refresh());
    return () => cancelAnimationFrame(id);
  }, [activePage, selectedDetailProduct, refresh]);

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: ColorOption, qty: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor.name === color.name
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity: qty }];
      }
    });
  };

  const updateCartQty = (index: number, newQty: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist toggle
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  // Filters logic
  const filteredProducts = products.filter((p) => {
    // 1. Category filter
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    
    // 2. Tag tag filter
    const matchesTag = selectedTag === 'all' || p.tag === selectedTag;

    // 3. Search query filter
    const searchLow = searchQuery.toLowerCase().trim();
    const matchesSearch = !searchLow || 
      p.name.toLowerCase().includes(searchLow) ||
      p.enName.toLowerCase().includes(searchLow) ||
      p.description.toLowerCase().includes(searchLow) ||
      (p.material && p.material.toLowerCase().includes(searchLow));

    return matchesCategory && matchesTag && matchesSearch;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.discountPrice || a.price;
    const priceB = b.discountPrice || b.price;

    if (sortBy === 'priceAsc') return priceA - priceB;
    if (sortBy === 'priceDesc') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default
  });

  return (
    <div className="min-h-screen bg-nude-base text-nude-dark font-sans selection:bg-nude-accent selection:text-white select-none pb-0">
      
      {/* Dynamic luxury magnetic cursor trace */}
      {enableCursor && (
        <div
          className="hidden md:block fixed pointer-events-none z-[9999] rounded-full mix-blend-difference transition-all duration-75"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            width: isHoveringClickable ? '50px' : '20px',
            height: isHoveringClickable ? '50px' : '20px',
            backgroundColor: 'rgba(164, 133, 110, 0.8)',
            transform: 'translate(-50%, -50%)',
            boxShadow: isHoveringClickable ? '0 0 20px rgba(164, 133, 110, 0.4)' : 'none',
          }}
        />
      )}

      {/* Main Header navigation */}
      <Header
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        activePage={activePage}
        onPageChange={(page) => {
          setActivePage(page);
          setSelectedDetailProduct(null);
          scrollToTop();
        }}
      />

      {activePage === 'home' && (
        <>
          {/* Hero display with slider carousel */}
          <HeroSection onExplore={handleExploreClick} />

          {/* Bento categories block */}
          <BentoCategories
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              handleExploreClick();
            }}
          />

          {/* Lookbook horizontal sliders strip */}
          <Lookbook />
        </>
      )}

      {/* PRODUCT LISTINGS SECTION */}
      {activePage === 'home' && (
        <div 
          ref={productsSectionRef} 
          id="products_showcase_section" 
          className="py-24 bg-nude-base font-sans rtl scroll-mt-20 border-b border-nude-border relative overflow-hidden"
        >
        {/* Tailor Pattern Wireframe & Precision Lines Drawing background */}
        <div className="absolute inset-y-0 inset-x-0 z-0 pointer-events-none opacity-25">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Left drafting ruler */}
            <motion.line 
              x1="2%" y1="5%" x2="2%" y2="95%" 
              stroke="#A4856E" strokeWidth="0.75"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8 }}
            />
            {/* Left ruler ticks */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.line
                key={`tick-l-${i}`}
                x1="2%" y1={`${10 + i * 6}%`} x2="2.8%" y2={`${10 + i * 6}%`}
                stroke="#A4856E" strokeWidth="0.5"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 0.5, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              />
            ))}

            {/* Right drafting ruler */}
            <motion.line 
              x1="98%" y1="5%" x2="98%" y2="95%" 
              stroke="#A4856E" strokeWidth="0.75"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8 }}
            />
            {/* Right ruler ticks */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.line
                key={`tick-r-${i}`}
                x1="98%" y1={`${10 + i * 6}%`} x2="97.2%" y2={`${10 + i * 6}%`}
                stroke="#A4856E" strokeWidth="0.5"
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 0.5, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              />
            ))}

            {/* Faint luxury geometric angle alignment arc */}
            <motion.circle
              cx="5%"
              cy="50%"
              r="100"
              stroke="#A4856E"
              strokeWidth="0.5"
              strokeDasharray="3 3"
              fill="none"
              initial={{ pathLength: 0, rotate: 0 }}
              whileInView={{ pathLength: 1, rotate: 45 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
            <motion.circle
              cx="95%"
              cy="25%"
              r="80"
              stroke="#A4856E"
              strokeWidth="0.5"
              strokeDasharray="2 4"
              fill="none"
              initial={{ pathLength: 0, rotate: 0 }}
              whileInView={{ pathLength: 1, rotate: -45 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2 }}
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section banner or dynamic tags */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
            <div className="text-right">
              <p className="text-nude-accent text-xs sm:text-sm font-semibold tracking-widest uppercase mb-1 flex items-center justify-start gap-1">
                <span>NEW ARRIVALS ATELIER</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-nude-dark">
                {activeCategory === 'all' && 'تمامی کالکشن‌های زارا الیت'}
                {activeCategory === 'men' && 'کت، بافت و کت‌وشلوارهای مردانه'}
                {activeCategory === 'women' && 'بارانی، شومیز و پالتوهای زنانه'}
                {activeCategory === 'kids' && 'پوشاک لطیف ارگانیک بچگانه'}
                {activeCategory === 'accessories' && 'کیف، لوفر جیر و عینک آفتابی اکسسوری'}
              </h2>
              <p className="text-nude-muted text-xs sm:text-sm mt-3 font-light max-w-2xl leading-relaxed">
                ارزیابی فصلی با بهترین الیاف پشم، کشمیر، کتان و ابریشم‌های مرغوب. بر روی کالاها کلیک کنید تا نمای ۳۶۰ درجه و سایزبندی دقیق را ارزیابی فرمایید.
              </p>
            </div>
 
            {/* Quick search bar */}
            <div className="w-full md:w-80">
              <input
                type="text"
                placeholder="فیلتر آنی کالا (مثال: پشم، چرم، بژ)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-nude-card border border-nude-border rounded-sm p-3 text-xs text-nude-dark focus:outline-none focus:border-nude-accent focus:ring-0 text-right shadow-sm"
              />
            </div>
          </div>
 
          {/* ADVANCED FILTER & SORT BUTTONS FRAME */}
          <div className="bg-nude-panel border border-nude-border p-4 sm:p-5 rounded-sm mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 text-xs shadow-sm">
            
            {/* Tag Filter Tabs (Right side) */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-nude-muted font-bold ml-2 flex items-center gap-1.5 grayscale shrink-0">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>برچسب فصلی:</span>
              </span>
 
              {[
                { label: 'همه البسه', value: 'all' as const },
                { label: 'تازه رسیده‌ها ✨', value: 'جدید' as const },
                { label: 'سفارشی مودی 🌟', value: 'ویژه' as const },
                { label: 'محبوب بازار 🔥', value: 'پرفروش' as const },
                { label: 'حراج فصلی 🏷️', value: 'حراج' as const }
              ].map((tag) => (
                <button
                  key={tag.value}
                  onClick={() => setSelectedTag(tag.value)}
                  className={`px-3 py-2 rounded-sm font-semibold border transition duration-300 cursor-pointer ${
                    selectedTag === tag.value 
                      ? 'bg-nude-accent text-white border-nude-accent font-black shadow-sm shadow-nude-accent/10' 
                      : 'bg-nude-card border-nude-border text-nude-dark hover:border-nude-accent/60'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
 
            {/* Sort Dropdown (Left side) */}
            <div className="flex items-center gap-3 justify-end">
              <span className="text-nude-muted font-bold whitespace-nowrap">مرتب‌سازی بر اساس:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-nude-card border border-nude-border rounded-sm p-2.5 text-nude-dark focus:outline-none focus:border-nude-accent cursor-pointer text-xs leading-none"
              >
                <option value="default">پیش‌فرض ژورنال</option>
                <option value="priceAsc">قیمت: ارزان به گران</option>
                <option value="priceDesc">قیمت: گران به ارزان</option>
                <option value="rating">محبوبیت ستاره دار</option>
              </select>
            </div>
 
          </div>
 
          {/* ACTIVE COUNTS OR EMPTY STATE */}
          <div className="mb-6 flex justify-between items-center text-xs text-nude-muted">
            <span>نمایش <strong>{sortedProducts.length}</strong> محصول منطبق</span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-nude-accent hover:underline"
              >
                پاک کردن فیلتر متنی
              </button>
            )}
          </div>
 
          {/* PRODUCTS GRID SHOWCASE */}
          <AnimatePresence mode="popLayout">
            {sortedProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center space-y-4"
              >
                <p className="text-nude-muted text-base font-light">هیچ لباسی با فیلترهای بالا همخوانی نداشت.</p>
                <button
                  onClick={() => {
                    setSelectedTag('all');
                    setActiveCategory('all');
                    setSortBy('default');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-nude-card border border-nude-border text-nude-dark hover:text-nude-accent rounded-sm text-xs cursor-pointer shadow-sm"
                >
                  حذف تمام فیلترها و بازیابی گالری
                </button>
              </motion.div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
              >
                {sortedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickView={(product) => setQuickViewProduct(product)}
                    onToggleWishlist={toggleWishlist}
                    isWishlisted={wishlist.some(item => item.id === p.id)}
                    onNavigateToDetail={(prod) => {
                      setSelectedDetailProduct(prod);
                      setActivePage('product-detail');
                      scrollToTop();
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
      )}

      {activePage === 'home' && (
      /* QUICK EXPLORE / BOTTOM HIGHLIGHT STORIES */
      <section className="py-24 bg-[#FAF6F0] font-sans rtl text-right border-b border-nude-border relative overflow-hidden">
        
        {/* Center continuous golden line aesthetic vector drawing (drawn on reveal) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
            {/* Golden luxury waves representing premium packaging ribbon fabric */}
            <motion.path
              d="M 100,50 Q 250,300 500,100 T 900,350"
              stroke="#A4856E"
              strokeWidth="0.75"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
            <motion.path
              d="M 120,70 Q 270,320 520,120 T 920,370"
              stroke="#A4856E"
              strokeWidth="0.3"
              strokeDasharray="3 3"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="inline-flex gap-2 text-nude-accent text-xs tracking-widest font-bold uppercase justify-center">
            <Sparkles className="h-4 w-4" />
            <span>ZARA ELITE ATELIER EXPERIENCE</span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl font-extrabold text-nude-dark">کیفیت منحصر به فرد در بسته‌بندی نفیس هدیه</h2>
          
          <p className="text-nude-muted text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto">
            کلیه سفارشات زارا الیت، پیوستِ عطر اختصاصی برند و بسته‌بندی با روبان مات الیت به همراه هولدر چوبی کت ارسال می‌گردد. کمال‌گرایی ما در کوچک‌ترین مبانی بسته‌بندی نیز جاری است.
          </p>
 
          <div className="grid grid-cols-3 gap-6 pt-6 max-w-lg mx-auto">
            <div className="space-y-1.5 p-3.5 bg-nude-card border border-nude-border rounded-sm shadow-sm">
              <Clock className="h-5 w-5 text-nude-accent mx-auto" />
              <h4 className="text-xs font-bold text-nude-dark">کدرهگیری آنی</h4>
              <p className="text-[10px] text-nude-muted">ارسال پیامک مراحل پردازش کالا</p>
            </div>
            
            <div className="space-y-1.5 p-3.5 bg-nude-card border border-nude-border rounded-sm shadow-sm">
              <RotateCcw className="h-5 w-5 text-nude-accent mx-auto" />
              <h4 className="text-xs font-bold text-nude-dark">گارانتی ۱۰۰٪</h4>
              <p className="text-[10px] text-nude-muted">ضمانت انحصاری اصالت فیزیکی</p>
            </div>
            
            <div className="space-y-1.5 p-3.5 bg-nude-card border border-nude-border rounded-sm shadow-sm">
              <ThumbsUp className="h-5 w-5 text-nude-accent mx-auto" />
              <h4 className="text-xs font-bold text-nude-dark">اتوکشی نهایی</h4>
              <p className="text-[10px] text-nude-muted">تحویل کاملاً آماده با دوخت کاور</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Catalog Products Page */}
      {activePage === 'products' && (
        <ProductsPage
          onQuickView={(product) => setQuickViewProduct(product)}
          onToggleWishlist={toggleWishlist}
          wishlist={wishlist}
          initialCategory={activeCategory}
          onNavigateToDetail={(product) => {
            setSelectedDetailProduct(product);
            setActivePage('product-detail');
            scrollToTop();
          }}
        />
      )}

      {/* Single Product Detail Page */}
      {activePage === 'product-detail' && (
        <ProductDetailPage
          product={selectedDetailProduct || products[0]}
          onBack={() => {
            setActivePage('products');
            scrollToTop();
          }}
          onAddToCart={handleAddToCart}
          onToggleWishlist={toggleWishlist}
          isWishlisted={wishlist.some(item => item.id === (selectedDetailProduct?.id || ''))}
        />
      )}

      {/* Fashion Editorial Galleries */}
      {activePage === 'galleries' && (
        <GalleriesPage
          onBrowseCategory={(cat) => {
            setActiveCategory(cat);
            setActivePage('products');
            scrollToTop();
          }}
        />
      )}

      {/* Boutique Location & Reservation VIP Appointments */}
      {activePage === 'contact' && (
        <ContactPage />
      )}
 
      {/* FOOTER BLOCK WITH DETAILED TYPOGRAPHY */}
      <footer className="bg-nude-dark text-[#FAF6F0] font-sans rtl text-right border-t border-nude-border divide-y divide-nude-border/10">
        
        {/* Upper footer grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand description (Takes 4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="tracking-widest text-[#FAF6F0]">
              <h3 className="text-3xl font-serif font-black">ZARA</h3>
              <span className="text-xs text-nude-accent tracking-[0.3em] font-sans">ELITE BOUTIQUE</span>
            </div>
            <p className="text-neutral-300 text-xs sm:text-sm font-light leading-relaxed">
              شعبه حضوری و مرکزی زارا الیت، محیطی چندحسی به مساحت ۵۰۰ متر مربع واقع در شمال تهران پاسداران، گالری لباس‌های لوکس با طراحی‌های برگزیده زارا و برندهای کژوال‌لوکس دنیا.
            </p>
            
            <div className="flex gap-4 pt-2">
              <Instagram className="h-5 w-5 text-nude-accent hover:text-white cursor-pointer transition" />
              <Mail className="h-5 w-5 text-nude-accent hover:text-white cursor-pointer transition" />
              <PhoneCall className="h-5 w-5 text-nude-accent hover:text-white cursor-pointer transition" />
            </div>
          </div>
 
          {/* Col 2: Useful links (Takes 2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-[#FAF6F0] border-r-2 border-nude-accent pr-2">کالکشن‌ها</h4>
            <ul className="space-y-2.5 text-xs text-neutral-300 font-light">
              <li className="hover:text-nude-accent cursor-pointer transition" onClick={() => { setActiveCategory('women'); handleExploreClick(); }}>پالتو و بارانی زنانه</li>
              <li className="hover:text-nude-accent cursor-pointer transition" onClick={() => { setActiveCategory('men'); handleExploreClick(); }}>کت‌های پشمی مردانه</li>
              <li className="hover:text-nude-accent cursor-pointer transition" onClick={() => { setActiveCategory('kids'); handleExploreClick(); }}>لاین پوشاک طبیعی کودکان</li>
              <li className="hover:text-nude-accent cursor-pointer transition" onClick={() => { setActiveCategory('accessories'); handleExploreClick(); }}>کفش، لوفر و عینک آفتابی</li>
            </ul>
          </div>
 
          {/* Col 3: Hours & Addresses (Takes 3/4 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-[#FAF6F0] border-r-2 border-nude-accent pr-2">اطلاعات شعب حضوری</h4>
            <div className="space-y-3 text-xs text-neutral-300 font-light leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-nude-accent shrink-0 mt-0.5" />
                <span>تهران، پاسداران، نبش بوستان چهارم، پلاک ۱۸۰، آتلیه حضوری زارا الیت</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="h-3.5 w-3.5 text-nude-accent shrink-0 mt-0.5" />
                <span>ساعات کار گالری: همه روزه از ساعت ۱۰:۳۰ الی ۲۱:۳۰ (جمعه‌ها از ساعت ۱۶:۰۰ الی ۲۱:۳۰)</span>
              </p>
            </div>
          </div>
 
          {/* Col 4: Newsletter widget (Takes 3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-[#FAF6F0] border-r-2 border-nude-accent pr-2">خبرنامه فصلی زارا</h4>
            <p className="text-neutral-300 text-[11px] font-light leading-normal">
              با اشتراک در خبرنامه الیت، پیش از سایرین از آفرهای لوکال فصلی و حراج‌های مخفی زارا مطلع شوید.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="آدرس ایمیل شما"
                className="bg-[#2D241C] border border-[#44382C] p-2 rounded-sm text-xs focus:outline-none focus:border-nude-accent w-full text-right text-white"
              />
              <button 
                onClick={() => alert('ایمیل شما با موفقیت در فهرست طلایی خبرنامه ثبت شد. تشکر!')}
                className="bg-nude-accent text-white font-bold px-4 py-2 text-xs rounded-sm hover:bg-nude-hover transition duration-300 cursor-pointer"
              >
                ثبت
              </button>
            </div>
          </div>
 
        </div>
 
        {/* Lower footer copyrights and optional trace cursor toggles */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          
          <p>© کلیه حقوق مادی و معنوی این سایت متعلق به گالری زارا الیت ZARA ELITE می‌باشد. توسعه با عشق و سادگی.</p>
          
          {/* Optional tracer toggles list */}
          <div className="flex gap-4 items-center">
            
            <button
              onClick={() => setEnableCursor(!enableCursor)}
              className={`p-2.5 rounded-full border transition cursor-pointer flex items-center gap-1.5 ${
                enableCursor 
                  ? 'bg-nude-accent text-white border-nude-accent' 
                  : 'bg-[#2D241C] border border-nude-border/10 text-neutral-300 hover:text-white'
              }`}
            >
              <div className={`h-2 w-2 rounded-full ${enableCursor ? 'bg-[#FAF6F0] animate-ping' : 'bg-neutral-500'}`} />
              <span>{enableCursor ? 'غیرفعال‌سازی نشانه سه‌بعدی موس' : 'رندر نشانه مغناطیسی متحرک'}</span>
            </button>
 
            <button
              onClick={() => {
                scrollToTop();
              }}
              className="p-2.5 rounded-full bg-[#2D241C] border border-nude-border/10 text-neutral-300 hover:text-white transition cursor-pointer"
              title="برگشت به ابتدای بالا"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
 
          </div>
 
        </div>
 
      </footer>

      {/* QUICK VIEW DETAILS MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* CART DRAWER SLIDER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
      />

      {/* WISHLIST OVERLAY SIDE DRAWER */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div
              id="wishlist_backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#231911]/60 z-50 backdrop-blur-sm"
              onClick={() => setIsWishlistOpen(false)}
            />
            <motion.div
              id="wishlist_drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-nude-card border-l border-nude-border z-50 p-6 flex flex-col justify-between rtl font-sans"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-nude-border">
                  <div className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />
                    <h3 className="text-lg font-bold text-nude-dark">علاقه‌مندی‌های من</h3>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="text-nude-muted hover:text-nude-dark focus:outline-none cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
 
                {wishlist.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <Heart className="h-8 w-8 text-nude-muted/60 mx-auto" />
                    <p className="text-nude-muted text-xs font-light">هنوز لباسی به لیست پیوند علاقه‌مندی‌ها متصل نگردیده است.</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[70vh] overflow-y-auto" data-lenis-prevent>
                    {wishlist.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3 p-2 bg-nude-panel hover:bg-white border border-nude-border rounded-sm relative"
                      >
                        <div className="h-16 w-16 bg-nude-base rounded overflow-hidden shrink-0 border border-nude-border/40">
                          <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        
                        <div className="flex-grow space-y-1">
                          <h4 className="text-xs font-bold text-nude-dark line-clamp-1">{item.name}</h4>
                          <p className="text-rose-700 text-[11px] font-bold font-price">
                            {formatPrice(item.discountPrice || item.price)}{' '}
                            <span className="font-sans tracking-normal font-semibold">تومان</span>
                          </p>
                          <button
                            onClick={() => {
                              setQuickViewProduct(item);
                              setIsWishlistOpen(false);
                            }}
                            className="text-[10px] text-nude-accent hover:underline inline-flex items-center gap-1 font-semibold cursor-pointer"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            <span>خرید فوری و چرخش ۳۶۰°</span>
                          </button>
                        </div>
 
                        {/* Remove liked heart */}
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="absolute top-2 left-2 text-rose-400 hover:text-rose-600 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
 
              <div className="pt-6 border-t border-nude-border">
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="w-full py-3 bg-nude-base hover:bg-nude-panel border border-nude-border text-nude-dark rounded-sm text-xs font-bold cursor-pointer transition"
                >
                  بازگشت به فروشگاه
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
