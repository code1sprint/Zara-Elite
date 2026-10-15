import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Eye, Camera, Quote, X, Calendar, MapPin } from 'lucide-react';
import { collections } from '../mockData';
import { galleryImages } from '../assets/images';

interface GalleriesPageProps {
  onBrowseCategory: (cat: 'men' | 'women' | 'kids' | 'accessories') => void;
}

export default function GalleriesPage({ onBrowseCategory }: GalleriesPageProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const editorialSpreads = [
    {
      id: 'ed1',
      title: 'سکوت مجلل • کالکشن صامت بژ',
      subtitle: 'The Majesty of Silence in Beige Colors',
      description: 'یک مطالعه همه‌جانبه تجسمی روی بافت‌های خاکی، ترمه‌های شنی و پشم شتری سنگین. کمال شکلاتی الیت به زبان الیاف ناب.',
      designer: 'آتلیه طراحی میلان زارا',
      quote: 'خطوط ساده و رنگ‌های خنثی، قوی‌ترین ابزار بیان اصالت در مد معاصر هستند.',
      mainImage: galleryImages.ed1.main,
      secondaryImage: galleryImages.ed1.secondary,
      category: 'women' as const
    },
    {
      id: 'ed2',
      title: 'میراث کوک‌زنان • دقت میلی‌متری',
      subtitle: 'The Legacy of Tailored Contours',
      description: 'کشف هندسه در پشت یقه‌های گسترده بارانی‌ها و پالتوهای دبل برست. الهام گرفته از کارهای کلاسیک دهه ۷۰ ساخت بریتانیا.',
      designer: 'استادکار خیاط - لورنزو ونتی',
      quote: 'وقتی پشت یک کت را اتو می‌کشم، به انحنای آوانگارد حرکت بدن خریدار در باد می‌اندیشم.',
      mainImage: galleryImages.ed2.main,
      secondaryImage: galleryImages.ed2.secondary,
      category: 'men' as const
    },
    {
      id: 'ed3',
      title: 'اکسسوری‌های دست‌باف • جزئیات تعیین‌کننده',
      subtitle: 'The Whispering Aesthetics of Accessories',
      description: 'روایتی لوکس از برخورد چرم گرین بوفالو با فلزات صیقل داده شده و قفل‌های اختصاصی آبکاری طلا در کیف‌های دوشی.',
      designer: 'طراح کفش و چرم - ماریان رز',
      quote: 'یک استایل مجلل، از کیف و کفش آغاز می‌شود و البسه صرفاً قاب ثانویه‌ای بر آن هستند.',
      mainImage: galleryImages.ed3.main,
      secondaryImage: galleryImages.ed3.secondary,
      category: 'accessories' as const
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-nude-base font-sans rtl text-right py-14 relative overflow-hidden"
    >
      
      {/* Background Tailor measurements blueprint drawing */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Continuous curving wave representing premium silk thread */}
          <motion.path
            d="M -100,200 C 200,50 400,600 800,200 T 1700,500"
            stroke="#A4856E" strokeWidth="0.8" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
          {/* Alignment cross marks */}
          <path d="M 50,50 L 70,50 M 60,40 L 60,60" stroke="#A4856E" strokeWidth="0.5" />
          <path d="M 950,750 L 970,750 M 960,740 L 960,760" stroke="#A4856E" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Title Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-20">
          <span className="text-nude-accent text-xs tracking-[0.4em] font-black uppercase flex items-center justify-center gap-1.5">
            <Camera className="h-4 w-4 text-nude-accent" />
            <span>ELITE FASHION JOURNAL 2026</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-nude-dark leading-tight">
            ژورنال مصور زارا الیت
          </h1>
          <p className="text-xs sm:text-sm text-nude-muted font-light leading-relaxed max-w-xl mx-auto">
            مجموعه‌ای از پرتره‌ها، مفاهیم آوانگارد پشت طراحی‌ها و کوک‌های نامرئی کت و بارانی‌ها. بر روی تصاویر کلیک کنید تا نمای بزرگ با تفکیک بافت پارچه را مشاهده بفرمایید.
          </p>
          <div className="h-[1px] w-24 bg-nude-accent mx-auto mt-6" />
        </div>

        {/* MASONRY EDITORIAL ARTICLES */}
        <div className="space-y-32">
          {editorialSpreads.map((spread, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={spread.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
              >
                
                {/* Images Spread Layout Grid (Takes 6 cols) */}
                <div className={`lg:col-span-7 grid grid-cols-12 gap-4 relative ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  
                  {/* Drawing measurements background */}
                  <div className="absolute inset-x-0 -top-10 h-64 pointer-events-none opacity-25 z-0">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <motion.rect
                        x="5" y="10" width="90" height="80"
                        stroke="#A4856E" strokeWidth="0.25" strokeDasharray="2 4" fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5 }}
                      />
                    </svg>
                  </div>

                  {/* Primary Large Image */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    className="col-span-8 overflow-hidden border border-nude-border rounded-sm relative group cursor-pointer shadow-sm z-10"
                    onClick={() => setLightboxImage(spread.mainImage)}
                  >
                    <img 
                      src={spread.mainImage} 
                      alt={spread.title}
                      className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-104 filter brightness-[0.96]"
                    />
                    <div className="absolute inset-0 bg-[#231911]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/90 p-3 rounded-full border border-nude-border text-nude-dark flex items-center justify-center gap-1.5 shadow-md">
                        <Eye className="h-4.5 w-4.5" />
                        <span className="text-[10px] font-bold">بزرگنمایی الیاف</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Secondary Overlapping Image */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-25px' }}
                    transition={{ delay: 0.3 }}
                    className="col-span-4 self-end -mt-12 overflow-hidden border border-nude-border rounded-sm relative group cursor-pointer shadow-md z-20 hover:-translate-y-2 transition-transform duration-300 bg-white"
                    onClick={() => setLightboxImage(spread.secondaryImage)}
                  >
                    <img 
                      src={spread.secondaryImage} 
                      alt={spread.title}
                      className="w-full aspect-[3/4] object-cover filter brightness-[0.98]"
                    />
                  </motion.div>

                </div>

                {/* Narrative Typography Details Panel (Takes 5 cols) */}
                <div className={`lg:col-span-5 space-y-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  
                  <span className="text-[10px] font-black tracking-widest text-nude-accent bg-white border border-nude-border py-1 px-3.5 rounded-sm inline-block shadow-sm">
                    {spread.designer}
                  </span>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-nude-dark tracking-tight leading-snug">
                      {spread.title}
                    </h2>
                    <p className="text-xs font-semibold text-nude-accent tracking-wider font-mono">
                      {spread.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-nude-muted font-light leading-relaxed text-justify">
                    {spread.description}
                  </p>

                  {/* Quote block */}
                  <div className="p-5 bg-[#FAF6F0] border-r-4 border-nude-accent rounded-sm space-y-1 relative">
                    <Quote className="h-8 w-8 text-nude-accent/20 absolute top-2 left-2" />
                    <p className="text-xs italic text-nude-dark font-serif font-black leading-relaxed">
                      "{spread.quote}"
                    </p>
                  </div>

                  {/* Quick Action Navigate */}
                  <button
                    onClick={() => onBrowseCategory(spread.category)}
                    className="group inline-flex items-center gap-1.5 text-xs text-nude-dark font-extrabold hover:text-nude-accent transition cursor-pointer border-b border-nude-dark pb-1"
                  >
                    <span>بررسی لباس‌های این کالکشن</span>
                    <ArrowRight className="h-4 w-4 transform rotate-180 group-hover:-translate-x-1 transition-transform" />
                  </button>

                </div>

              </div>
            );
          })}
        </div>

        {/* BOTTOM METADATA COLLAGE */}
        <div className="mt-40 border-t border-nude-border/60 pt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-6 bg-[#FAF6F0] border border-nude-border rounded text-center space-y-3 relative overflow-hidden">
            <Calendar className="h-6 w-6 text-nude-accent mx-auto" />
            <h4 className="text-sm font-bold text-nude-dark">تاریخ‌های انتشار فصلی</h4>
            <p className="text-xs text-nude-muted font-light leading-relaxed">
              هر ماه، ۳ اثر انحصاری و با تیراژ محدود (تنها ۲۰ کلاه/بارانی در کشور) توسط آتلیه مرکزی پاسداران منتشر می‌شود.
            </p>
          </div>

          <div className="p-6 bg-[#FAF6F0] border border-nude-border rounded text-center space-y-3 relative overflow-hidden">
            <Camera className="h-6 w-6 text-nude-accent mx-auto" />
            <h4 className="text-sm font-bold text-nude-dark">عکاسی آنالوگ ژورنال</h4>
            <p className="text-xs text-nude-muted font-light leading-relaxed">
              تصاویر کاتالوگ تماماً با دوربین‌های مدیوم فرمت هاسلبلاد و به شیوه ارگانیک با نور خورشید ثبت می‌شوند تا بافت واقعی الیاف قابل رویت باشد.
            </p>
          </div>

          <div className="p-6 bg-[#FAF6F0] border border-nude-border rounded text-center space-y-3 relative overflow-hidden">
            <MapPin className="h-6 w-6 text-nude-accent mx-auto" />
            <h4 className="text-sm font-bold text-nude-dark">نمایش تکی در آتلیه پاسداران</h4>
            <p className="text-xs text-nude-muted font-light leading-relaxed">
              شما می‌توانید با رزرو رایگان وقت و هماهنگی قبلی، کانسپت و فیتینگ حضوری لباس‌ها را در کافی‌لاین آتلیه تجربه کنید.
            </p>
          </div>

        </div>

      </div>

      {/* PICTURE LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#231911]/90 z-[999] flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 left-6 text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur cursor-pointer transition"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="max-w-4xl max-h-[85vh] overflow-hidden border border-white/10 rounded-sm bg-[#19130F]"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={lightboxImage} 
                alt="Enlarged raw fibers texture"
                className="max-h-[80vh] w-auto object-contain filter contrast-[1.02]"
              />
              <div className="p-4 bg-[#19130F] text-center">
                <p className="text-[11px] text-neutral-400 font-mono tracking-widest uppercase">ZARA ELITE HIGH-FIDELITY FIBER VIEW • CLOSE TO EXIT</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
