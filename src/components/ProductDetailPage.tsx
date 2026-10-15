import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Star, 
  Check, 
  Grid 
} from 'lucide-react';
import { Product, ColorOption } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: string, color: ColorOption, qty: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductDetailPage({
  product,
  onBack,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}: ProductDetailPageProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);
  
  // 360° Rotation View Active Frame State (usesviews360 array in mockData)
  const is360Available = !!(product.views360 && product.views360.length > 0);
  const views = is360Available ? product.views360! : product.images;
  const [rotationFrame, setRotationFrame] = useState(0);
  const [is360Mode, setIs360Mode] = useState(false);

  const prev360Frame = () => {
    setRotationFrame((prev) => (prev === 0 ? views.length - 1 : prev - 1));
  };

  const next360Frame = () => {
    setRotationFrame((prev) => (prev === views.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCartWithAnimation = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setIsAddedFeedback(true);
    setTimeout(() => {
      setIsAddedFeedback(false);
    }, 2800);
  };

  const formattedPrice = formatPrice(product.price);
  const formattedDiscountPrice = product.discountPrice ? formatPrice(product.discountPrice) : undefined;

  // Static Mock Reviews matching high jewelry aesthetic
  const mockReviews = [
    { name: 'مانا خسروی', date: '۱۴۰۵/۰۲/۱۵', rating: 5, comment: 'برش فوق‌العاده تمیز و حرفه‌ای. بسته‌بندی لباس کاملاً رویال همراه عطر و آویز چوبی درجه‌یک ارسال شده بود. ممنون از زارا الیت.' },
    { name: 'علیرضا راد', date: '۱۴۰۵/۰۳/۰۲', rating: 5, comment: 'پشم بکاررفته توی این کت لطافت متفاوتی داره، بوی طبیعی میده و تنخورش استثناییه. ارزش تک تک تومانی که پرداختم داشت.' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-nude-base font-sans rtl text-right py-14 relative"
    >
      {/* Background Architectural lines drawn dynamically */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.line
            x1="5%" y1="20%" x2="95%" y2="20%"
            stroke="#A4856E" strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8 }}
          />
          <motion.path
            d="M 50,200 L 120,400 Q 300,500 500,300"
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="3 6" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation & Back Action */}
        <div className="mb-10 flex items-center justify-between border-b border-nude-border/50 pb-5">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-xs font-black text-nude-dark hover:text-nude-accent transition cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
            <span>بازگشت به گالری آثار</span>
          </button>

          <div className="text-xs text-nude-muted font-light">
            زارا الیت / <span className="font-semibold text-nude-dark">{product.name}</span>
          </div>
        </div>

        {/* Master Details Split Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-right">
          
          {/* RIGHT SIDE: Interactive Image & 360° Rotate Viewer (Takes 6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            
            <div id="product_image_viewer" className="relative aspect-[3/4] bg-white border border-nude-border overflow-hidden rounded-sm select-none">
              
              {/* Main Visual Render */}
              <AnimatePresence mode="wait">
                {is360Mode ? (
                  // 360 Mode Active State
                  <motion.div
                    key="viewer-360"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-[#FAF6F0]"
                  >
                    <img 
                      src={views[rotationFrame]} 
                      alt="360 view model frame" 
                      className="w-full h-full object-cover transition-all"
                    />

                    {/* Left & Right Interactive Rotating Triggers */}
                    <button 
                      onClick={prev360Frame}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white border border-nude-border text-nude-dark hover:text-nude-accent rounded-full transition cursor-pointer"
                      title="چرخش به چپ"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={next360Frame}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white border border-nude-border text-nude-dark hover:text-nude-accent rounded-full transition cursor-pointer"
                      title="چرخش به راست"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    <div className="absolute bottom-4 inset-x-0 text-center">
                      <span className="bg-[#19130F] text-white text-[10px] tracking-widest font-bold py-1.5 px-4 rounded-full shadow-md uppercase">
                        وضعیت ۳۶۰ درجه فعال • فریم {rotationFrame + 1} از {views.length}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  // Regular Multi-view Image Slider Active State
                  <motion.img
                    key={activeImgIndex}
                    src={product.images[activeImgIndex]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover filter brightness-[0.98] hover:brightness-100 transition-all duration-300"
                  />
                )}
              </AnimatePresence>

              {/* Tag/Sticker floating */}
              {product.tag && (
                <div className="absolute top-4 right-4 bg-nude-accent text-white text-[11px] font-black py-1 px-3 rounded-sm shadow-sm">
                  {product.tag}
                </div>
              )}

              {/* Toggle Viewer Buttons (360 vs Static) */}
              {is360Available && (
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <button
                    onClick={() => setIs360Mode(!is360Mode)}
                    className={`px-4 py-2 border rounded-sm text-xs font-extrabold shadow-md transition cursor-pointer flex items-center gap-1.5 ${
                      is360Mode
                        ? 'bg-nude-accent text-white border-nude-accent'
                        : 'bg-white/90 text-nude-dark border-nude-border hover:bg-white'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{is360Mode ? 'نمای عادی کاتالوگ' : 'شبیه‌ساز سه‌بعدی۳۶۰°'}</span>
                  </button>
                </div>
              )}

              {/* Dynamic decorative drafting double corner borders */}
              <div className="absolute inset-4 pointer-events-none overflow-hidden select-none z-10 pointer-events-none">
                <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <motion.rect
                    x="0" y="0" width="100" height="100"
                    stroke="#FAF6F0" strokeWidth="0.5" fill="none"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 1 }}
                  />
                </svg>
              </div>

            </div>

            {/* Thumbnails select row below */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveImgIndex(i);
                    setIs360Mode(false);
                  }}
                  className={`aspect-[3/4] bg-white border rounded-sm overflow-hidden transition-all duration-300 relative cursor-pointer ${
                    activeImgIndex === i && !is360Mode
                      ? 'border-nude-accent ring-2 ring-nude-accent/25 opacity-100'
                      : 'border-nude-border/70 opacity-75 hover:opacity-100 hover:border-nude-accent/40'
                  }`}
                >
                  <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>

          {/* LEFT SIDE: Premium product controls, size, color and checkout modules (Takes 6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Main Headline */}
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-nude-dark leading-tight">
                  {product.name}
                </h2>
                <p className="text-sm font-semibold tracking-wide text-nude-accent font-sans uppercase">
                  {product.enName}
                </p>
                
                {/* Stars / Reviews summaries */}
                <div className="flex items-center justify-start gap-1 p-0.5 text-amber-500 text-xs">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold font-mono mr-1">{product.rating}</span>
                  <span className="text-nude-muted font-light mr-1.5">• (۴ خریدار تایید شده الیت)</span>
                </div>
              </div>

              {/* Price Panel */}
              <div className="p-5 bg-[#FAF6F0] border border-nude-border rounded-sm relative max-w-md">
                
                {product.discountPrice ? (
                  <div className="space-y-1">
                    <p className="text-[11px] text-nude-muted font-light line-through font-price leading-none">
                      {formattedPrice}{' '}
                      <span className="font-sans tracking-normal">تومان</span>
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-black text-rose-700 font-price">
                        {formattedDiscountPrice}
                      </span>
                      <span className="text-xs text-rose-700 font-bold font-sans">تومان</span>
                      
                      <span className="mr-auto bg-rose-100 text-rose-800 text-[10px] font-black py-0.5 px-2 rounded-full">
                        تخفیف ویژه الیت
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-[#19130F] font-price">
                      {formattedPrice}
                    </span>
                    <span className="text-xs text-nude-dark font-bold font-sans">تومان</span>
                  </div>
                )}

              </div>

              {/* Description */}
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-nude-muted leading-relaxed font-light font-sans text-justify">
                  {product.description}
                </p>
                {product.material && (
                  <p className="text-xs text-nude-dark font-bold border-r-2 border-nude-accent pr-2 flex items-center justify-start gap-2 pt-2">
                    <span>فرمول تشکیل‌دهنده:</span>
                    <span className="font-light text-nude-muted">{product.material}</span>
                  </p>
                )}
              </div>

              {/* COLOR OPTION CHOOSER */}
              <div className="space-y-3">
                <span className="text-xs font-black text-nude-dark flex items-center gap-1 justify-start">
                  <span>انتخاب رنگ اختصاصی پالت:</span>
                  <span className="text-nude-muted font-light">({selectedColor.name})</span>
                </span>

                <div className="flex gap-2.5">
                  {product.colors.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(col)}
                      className={`relative h-9 w-9 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                        selectedColor.name === col.name
                          ? 'border-nude-accent ring-2 ring-nude-accent/25 scale-103'
                          : 'border-nude-border hover:border-nude-accent/50'
                      }`}
                      title={col.name}
                    >
                      <span className="h-6 w-6 rounded-full block" style={{ backgroundColor: col.value }} />
                      {selectedColor.name === col.name && (
                        <Check className="h-3 w-3 text-white absolute mix-blend-difference" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* SIZE RECOMMENDATION CHOOSER */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between max-w-sm">
                  <span className="text-xs font-black text-nude-dark">انتخاب چارت سایز ارگونومیک:</span>
                  <span className="text-[10px] text-nude-accent hover:underline cursor-pointer">جدول سانتی‌متر دور سینه</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2.5 rounded-sm text-xs font-bold transition-all duration-300 border cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#19130F] text-white border-[#19130F]'
                          : 'bg-white text-nude-dark border-nude-border hover:border-nude-accent'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY & PRIMARY ACTION PANEL */}
              <div className="pt-4 border-t border-nude-border/50 max-w-lg space-y-4">
                
                <div className="flex items-center gap-4">
                  {/* Qty Selector */}
                  <div className="flex items-center border border-nude-border rounded-sm bg-white overflow-hidden text-xs">
                    <button
                      onClick={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
                      className="p-3 hover:bg-neutral-100 transition font-black h-10 w-10 text-center flex items-center justify-center cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-4 font-extrabold text-nude-dark font-mono text-center w-8">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="p-3 hover:bg-neutral-100 transition font-black h-10 w-10 text-center flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Big Button */}
                  <button
                    onClick={handleAddToCartWithAnimation}
                    disabled={!product.inStock}
                    className="flex-grow py-3 bg-[#19130F] hover:bg-nude-hover text-white text-xs font-extrabold rounded-sm transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-neutral-300 disabled:cursor-not-allowed uppercase"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{product.inStock ? 'انتقال البسه به سبد خرید مات الیت' : 'اتمام موجودی در شعبه مرکزی'}</span>
                  </button>

                  {/* Wishlist Link */}
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3 border border-nude-border hover:border-rose-500 rounded-sm transition cursor-pointer flex items-center justify-center ${
                      isWishlisted ? 'bg-rose-50 text-rose-500 border-rose-200' : 'bg-white text-nude-muted hover:text-rose-500'
                    }`}
                    title="علاقه‌مندی"
                  >
                    <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* ADDED FEEDBACK ANIMATION BLOCK */}
                <AnimatePresence>
                  {isAddedFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-800 text-xs flex items-center gap-2.5"
                    >
                      <div className="h-5 w-5 bg-emerald-500 rounded-full text-white flex items-center justify-center shrink-0">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="font-bold">البسه با موفقیت به سبد الیت بسته شد!</p>
                        <p className="text-[10px] text-emerald-700/80 font-light mt-0.5">لوگو با قفل روبانی طلایی روی سفارش شما در آتلیه ست خواهد شد.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* BOUTIQUE TRUST STICKERS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md pt-5 text-xs text-nude-muted font-light">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-nude-accent shrink-0" />
                  <span>تضمین اصالت صد در صد زارا</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4.5 w-4.5 text-nude-accent shrink-0" />
                  <span>پیک درب منزل با هولدر چوبی</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4.5 w-4.5 text-nude-accent shrink-0" />
                  <span>امکان تعویض سایز پاسداران</span>
                </div>
              </div>

            </div>

            {/* ARTISAN DESIGNER NOTES COLUMN CONTAINER */}
            {product.designerNotes && (
              <div className="mt-8 p-5 bg-[#FAF6F0] border border-nude-border rounded-sm relative max-w-xl">
                <span className="text-[10px] font-black text-nude-accent tracking-widest block mb-1">ATELIER DESIGNER NOTES</span>
                <p className="text-xs italic text-nude-dark font-serif leading-relaxed pr-3 border-r border-nude-accent">
                  "{product.designerNotes}"
                </p>
              </div>
            )}

          </div>

        </div>

        {/* CUSTOMER REVIEWS SECTIONS */}
        <div className="mt-20 border-t border-nude-border/65 pt-12">
          <h3 className="text-xl font-bold text-nude-dark mb-8 flex items-center gap-2">
            <span>دیدگاه و تجربیات خریداران البسه الیت</span>
            <span className="text-xs font-bold text-nude-accent px-2 py-0.5 bg-[#FAF6F0] rounded border border-nude-border">
              {mockReviews.length} تجربه
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockReviews.map((rev, idx) => (
              <div key={idx} className="p-6 bg-[#FAF6F0] border border-nude-border rounded-sm space-y-3 relative text-right">
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-nude-dark">{rev.name}</h4>
                    <span className="text-[10px] text-nude-muted">{rev.date}</span>
                  </div>

                  <div className="flex text-amber-400 gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, r) => (
                      <Star key={r} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-nude-muted font-light leading-relaxed">
                  {rev.comment}
                </p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
