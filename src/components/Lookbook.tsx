import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Quote, Sparkles } from 'lucide-react';
import { lookbookImages } from '../assets/images';

export default function Lookbook() {
  const containerRef = useRef<HTMLDivElement>(null);

  const keyLookbooks = [
    {
      id: 'look1',
      title: 'استایل خیابانی پاییزه کپنهاگ',
      tag: 'NORDIC URBANITY',
      quote: 'وقار در پالتوهای فتر در تلاقی با کلاه‌های مشکی کلاسیک شکل می‌گیرد.',
      model: 'الیزابت سودربرگ - طراح ارشد زارا اروپا',
      image: lookbookImages.nordic,
      colorTag: 'بژ شنی و پشم طبیعی'
    },
    {
      id: 'look2',
      title: 'کت‌وشلوار دوخت لامینیت ایتالیا',
      tag: 'ITALIAN COUTURE',
      quote: 'برش‌های دست‌دوز شانه زارا الیت ساختار فوق‌العاده با ثباتی فراهم می‌کند.',
      model: 'کارلو پیستورینی - خیاط آتلیه میلان زارا',
      image: lookbookImages.italian,
      colorTag: 'سرمه‌ای زغالی با تودوزی سیلک'
    },
    {
      id: 'look3',
      title: 'کالکشنِ ابریشم خام و مینمال',
      tag: 'PURE SILK SERIES',
      quote: 'سبک‌بالی مطلق و عدم تفاخر، عصاره اصلی تفکر لوکس زرق‌وبرق‌گریز است.',
      model: 'میو شیباتا - مینیمالیست مطرح توکیو',
      image: lookbookImages.silk,
      colorTag: 'شیری صدف ارگانیک'
    },
    {
      id: 'look4',
      title: 'بوت‌های چرم بوفالو ساخت فلورانس',
      tag: 'FLORENTINE FOOTWEAR',
      quote: 'زیره واکس‌خورده و رویه دست‌کوک بوفالو، هر گام را مانا و استوار جلوه خواهد داد.',
      model: 'جولیو بونچی - طراح کفش چرمی آلپ زارا',
      image: lookbookImages.boots,
      colorTag: 'شکلاتی وینتیج'
    }
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = 400;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="lookbook_section" className="py-20 bg-[#F5EFEB] border-t border-b border-nude-border font-sans rtl overflow-hidden relative">
      
      {/* Background Flowing Premium Silk Thread SVG (scroll triggered) */}
      <div className="absolute inset-x-0 bottom-10 h-64 pointer-events-none opacity-30 z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 300" fill="none">
          <motion.path
            d="M -100,150 C 300,50 600,250 900,100 C 1200,-50 1300,150 1600,80"
            stroke="#A4856E"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
          <motion.path
            d="M -80,180 C 320,80 620,280 920,130 C 1220,-20 1320,180 1620,110"
            stroke="#A4856E"
            strokeWidth="0.4"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header containing text on the right and navigation sliders on the left */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16">
          <div className="text-right">
            <p className="text-nude-accent text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 flex items-center justify-start gap-1.5">
              <Sparkles className="h-4 w-4" />
              روایت استایل از زبان طراحان برتر
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-nude-dark tracking-tight">
              لوک‌بوک‌های هنری متمایز ZARA Elite
            </h2>
            <div className="h-0.5 w-16 bg-nude-accent mt-4 rounded-full" />
          </div>

          {/* Left Navigation Buttons for Lookbook Slider */}
          <div className="flex gap-3 justify-end items-center mt-6 sm:mt-0" dir="ltr">
            <button
              onClick={() => handleScroll('left')}
              className="p-3 border border-nude-border rounded-full hover:bg-nude-card hover:text-nude-dark text-nude-muted transition hover:border-nude-accent duration-300 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-3 border border-nude-border rounded-full hover:bg-nude-card hover:text-nude-dark text-nude-muted transition hover:border-nude-accent duration-300 cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Track */}
        <div
          ref={containerRef}
          className="flex gap-8 overflow-x-auto pb-8 scrollbar-thin scrollbar-thumb-nude-accent/30 scrollbar-track-transparent snap-x"
          data-lenis-prevent
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {keyLookbooks.map((look) => (
            <motion.div
              key={look.id}
              initial="initial"
              whileHover="hover"
              className="min-w-[310px] sm:min-w-[480px] bg-nude-card border border-nude-border p-5 relative snap-start group rounded-sm"
              variants={{
                initial: { y: 0 },
                hover: { y: -4, transition: { duration: 0.3 } }
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-nude-panel">
                <img
                  src={look.image}
                  alt={look.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 filter brightness-[0.96] group-hover:brightness-90"
                />
                
                {/* Visual Frame Border with dynamic vector drawing */}
                <div className="absolute inset-4 pointer-events-none z-10">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.rect
                      x="0"
                      y="0"
                      width="100"
                      height="100"
                      stroke="#A4856E"
                      strokeWidth="1.2"
                      fill="none"
                      variants={{
                        initial: { pathLength: 0, opacity: 0.2 },
                        hover: { pathLength: 1, opacity: 0.9, transition: { duration: 1.1, ease: 'easeInOut' } }
                      }}
                    />
                  </svg>
                </div>
                
                {/* Top Overlay details */}
                <div className="absolute top-6 right-6 bg-nude-base/90 backdrop-blur border border-nude-border/80 py-1.5 px-3 text-[10px] text-nude-dark font-bold shadow-sm">
                  {look.colorTag}
                </div>
              </div>

              {/* Quotes & details */}
              <div className="text-right space-y-4">
                <span className="text-[10px] font-mono tracking-[0.25em] text-nude-accent font-bold block mb-1">
                  {look.tag}
                </span>
                
                <h3 className="text-lg sm:text-xl font-bold text-nude-dark leading-tight">
                  {look.title}
                </h3>
                
                {/* Quotation Frame */}
                <div className="bg-[#FAF6F0] p-4 border-r-2 border-nude-accent text-nude-muted text-xs sm:text-sm leading-relaxed font-light italic relative">
                  <Quote className="absolute -top-3 left-4 h-6 w-6 text-nude-border/65 pointer-events-none opacity-40 rotate-[180deg]" />
                  <p className="relative z-10 z-index">{look.quote}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-nude-muted/80 pt-2">
                  <span>منبع: کالکشن بهاره</span>
                  <span className="font-light text-nude-muted">{look.model}</span>
                </div>
              </div>

              {/* Elegant overlay line for hover action */}
              <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-l from-nude-accent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-md" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
