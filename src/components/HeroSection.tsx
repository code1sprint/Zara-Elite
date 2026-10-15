import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShieldCheck, Truck, RefreshCw, PhoneCall, Sparkles } from 'lucide-react';
import { heroImages } from '../assets/images';

interface HeroSectionProps {
  onExplore: () => void;
}

export default function HeroSection({ onExplore }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: '01',
      title: 'استایل منحصر به فرد برای شما',
      subtitle: 'جدیدترین کالکشن ۲۰۲۶ از برترین طراحان زارا الیت سوئد و ایتالیا',
      description: 'دایره گسترده‌ای از پالتوهای فتر، بارانی‌های کلاسیک و پوشاک ترازِ اول اروپایی دست‌چین شده با بالاترین تراکم دوخت.',
      image: heroImages.autumnMinimal,
      accentColor: 'from-nude-accent/20 to-nude-base',
      tagline: 'ZARA Elite Autumn Minimal',
    },
    {
      id: '02',
      title: 'اصالت کلاسیک، نگرش آوانگارد',
      subtitle: 'کالکشن مردانه تمام پشم برای آنان که فراتر از کمال می‌اندیشند',
      description: 'کت‌های مدرن دبل‌برست و بافت کشمیری بسیار نرم و طبیعی که استایل کاری روزانه شما را دگرگون می‌کنند.',
      image: heroImages.eliteTailoring,
      accentColor: 'from-nude-accent/20 to-nude-base',
      tagline: 'Elite Tailoring Series',
    },
    {
      id: '03',
      title: 'شکوهِ مطلق در سادگی مینیمال',
      subtitle: 'پیشنهادات اختصاصی زنانه کلوگ، الیو جکتز و لاین نچرال سیلک',
      description: 'ابریشم خالص و لنین طبیعی بلژیکی، رنگ‌های ماتِ خنثی همراه با سایه‌های جادویی تبلور وقار شما در هر انجمن.',
      image: heroImages.silkMinimal,
      accentColor: 'from-nude-accent/20 to-nude-base',
      tagline: 'Luxe Accoutrements',
    }
  ];

  // Auto loop slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const currentData = slides[currentSlide];

  return (
    <section 
      id="hero_parallax_container" 
      className="relative min-h-[92vh] flex flex-col justify-between bg-[#19130F] text-white overflow-hidden select-none rtl font-sans"
    >
      {/* Background Gradient & Image with Parallax Transition */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.65, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `linear-gradient(to left, rgba(20,15,10,0.9), rgba(20,15,10,0.35)), url(${currentData.image})`,
            }}
          />
        </AnimatePresence>
        
        {/* Subtle Burgundy Overlay to match screen visual style */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#19130F] via-[#19130F]/45 to-[#A4856E]/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19130F] via-transparent to-[#19130F]/80" />
        
        {/* INTERACTIVE VECTOR DRAWING BOARD (Haute Couture Lines sketching dynamically) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none opacity-40">
          <AnimatePresence mode="wait">
            <motion.svg
              key={currentSlide}
              className="absolute w-full h-full"
              viewBox="0 0 1000 800"
              preserveAspectRatio="xMidYMid slice"
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Technical Blueprint Corner Alignment Marks */}
              <motion.path
                d="M 40,40 L 80,40 M 40,40 L 40,80"
                stroke="#A4856E"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ duration: 1.5 }}
              />
              <motion.path
                d="M 960,40 L 920,40 M 960,40 L 960,80"
                stroke="#A4856E"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ duration: 1.5 }}
              />
              
              {/* Abstract luxury sketch paths corresponding to selected slide theme */}
              {currentSlide === 0 && (
                <>
                  {/* Slide 1: Haute Silk Drape Wave (Continuous Wave Lines) */}
                  <motion.path
                    d="M -50 300 Q 250 150, 500 450 T 1050 200 M -50 350 Q 250 200, 500 500 T 1050 250"
                    stroke="url(#beigeGoldGradient)"
                    strokeWidth="1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.45 }}
                    exit={{ pathLength: 0, opacity: 0 }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="500"
                    cy="450"
                    r="4"
                    fill="#A4856E"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 2, duration: 0.5 }}
                  />
                </>
              )}

              {currentSlide === 1 && (
                <>
                  {/* Slide 2: Precision Tailoring Guidelines & Grid Blueprint */}
                  <motion.circle
                    cx="300"
                    cy="400"
                    r="150"
                    stroke="#A4856E"
                    strokeWidth="1"
                    strokeDasharray="4, 4"
                    fill="none"
                    initial={{ rotate: -90, pathLength: 0 }}
                    animate={{ rotate: 90, pathLength: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 3, ease: "linear" }}
                  />
                  <motion.path
                    d="M 150 400 L 450 400 M 300 250 L 300 550"
                    stroke="#A4856E"
                    strokeWidth="0.75"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.4 }}
                    transition={{ duration: 2 }}
                  />
                  <motion.path
                    d="M 170 280 L 430 520"
                    stroke="#A4856E"
                    strokeWidth="0.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.5, delay: 0.2 }}
                  />
                  <motion.rect
                    x="250"
                    y="350"
                    width="100"
                    height="100"
                    stroke="#A4856E"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                  />
                </>
              )}

              {currentSlide === 2 && (
                <>
                  {/* Slide 3: Organic Leaf Skeleton Coordinates - Pure Raw Linen/Silk theme */}
                  <motion.path
                    d="M 800 600 C 600 500, 500 300, 300 350 C 150 400, 200 200, 50 150"
                    stroke="#A4856E"
                    strokeWidth="1.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                  />
                  {/* Leaf-like side ribs */}
                  <motion.path
                    d="M 300 350 Q 320 280, 420 250 M 500 300 Q 520 200, 620 180 M 300 350 Q 240 420, 200 480"
                    stroke="#A4856E"
                    strokeWidth="0.75"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.5, delay: 0.5 }}
                  />
                </>
              )}

              {/* Universal Definition Gradients for luxury tone */}
              <defs>
                <linearGradient id="beigeGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FAF6F0" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#A4856E" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#231911" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </motion.svg>
          </AnimatePresence>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 relative z-10 flex-grow flex items-center">
        
        {/* Two Columns: Right Text & Left Slides indicator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-8 items-center pt-8">
          
          {/* Action Contents (takes 10 columns) */}
          <div className="lg:col-span-11 space-y-6 sm:space-y-8 text-right order-1 lg:order-2">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-nude-accent/20 border border-nude-accent/30 text-nude-accent-light text-xs tracking-wider rounded-full font-semibold"
            >
              <Sparkles className="h-3 w-3 animate-pulse text-nude-accent" />
              <span>جدیدترین کالکشن بهار و تابستان ۲۰۲۶</span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <p className="text-nude-accent font-sans tracking-[0.2em] uppercase text-xs sm:text-sm font-semibold opacity-95">
                  {currentData.tagline}
                </p>
                
                {/* Big beautiful display typography */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-black tracking-tight text-white leading-tight">
                  {currentData.title.split(' ').map((word, i) => (
                    <span key={i} className={i >= 3 ? 'text-nude-accent-light/95' : ''}>
                      {word}{' '}
                    </span>
                  ))}
                </h1>

                <p className="text-neutral-300 text-xs sm:text-sm max-w-xl leading-relaxed mt-2 font-light">
                  {currentData.subtitle}
                </p>

                <p className="text-neutral-200 text-sm sm:text-base max-w-xl leading-relaxed font-light hidden sm:block">
                  {currentData.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Custom Interactive Magnetic-Style Golden CTA button */}
            <div className="pt-2">
              <motion.button
                id="hero_cta_btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExplore}
                className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-nude-accent to-nude-hover text-white font-semibold px-8 py-4 sm:px-10 sm:py-4.5 rounded-sm hover:shadow-[0_0_30px_rgba(164,133,110,0.35)] transition-all duration-300 cursor-pointer text-sm sm:text-base tracking-wide"
              >
                <span>مشاهده کالکشن</span>
                <ArrowLeft className="h-4 sm:h-5 sm:w-5 w-4 group-hover:-translate-x-1.5 transition-transform duration-300" />
                
                {/* Visual hover border overlay */}
                <span className="absolute -inset-[3px] border border-nude-accent/20 rounded-sm scale-105 group-hover:scale-100 transition-transform duration-500 pointer-events-none" />
              </motion.button>
            </div>

          </div>

          {/* Vertical Slide indicator numbers (Takes 1 column, left side) */}
          <div className="lg:col-span-1 flex lg:flex-col flex-row gap-5 items-right justify-center order-2 lg:order-1 border-neutral-800/60 pb-8 lg:pb-0">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                id={`slide_selector_${slide.id}`}
                onClick={() => setCurrentSlide(index)}
                className="group flex lg:flex-col items-center gap-2 cursor-pointer outline-none text-right"
              >
                {/* Indicator text */}
                <span className={`text-[11px] font-mono tracking-wider transition-colors duration-300 ${
                  currentSlide === index ? 'text-nude-accent font-bold' : 'text-neutral-500 group-hover:text-neutral-300'
                }`}>
                  {slide.id}
                </span>
                
                {/* Bullet Line */}
                <div className="relative w-[30px] lg:w-[2px] h-[2px] lg:h-[30px] bg-neutral-800 rounded-full overflow-hidden">
                  {currentSlide === index && (
                    <motion.div 
                      layoutId="activeSlideBar"
                      className="absolute inset-0 bg-nude-accent"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Partners Brand Logo Stripe with beautiful blur backdrop */}
      <div id="brands_stripe" className="w-full bg-nude-panel/40 backdrop-blur-md border-t border-b border-nude-border py-4.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:justify-between text-xs tracking-[0.25em] font-serif text-nude-muted/65 uppercase">
            <span className="hover:text-nude-dark transition duration-300 text-sm font-bold tracking-widest text-[#231911]">ZARA</span>
            <span className="hover:text-nude-dark transition duration-300 text-xs font-semibold">MANGO</span>
            <span className="hover:text-nude-dark transition duration-300 text-xs">BLACKBERRYS</span>
            <span className="hover:text-nude-dark transition duration-300 text-sm font-bold tracking-[0.2em] text-[#231911]">H&M</span>
            <span className="hover:text-nude-dark transition duration-300 text-sm font-semibold">BOSS</span>
            <span className="hover:text-nude-dark transition duration-300 text-xs font-bold font-sans">NIKE</span>
            <span className="hover:text-nude-dark transition duration-300 text-xs font-bold font-sans">ADIDAS</span>
            <span className="hover:text-nude-dark transition duration-300 text-xs font-serif">LACOSTE</span>
          </div>
        </div>
      </div>

      {/* Luxury Commitments bar with custom Farsi icons and styling */}
      <div id="guarantees_stripe" className="w-full bg-nude-base border-b border-nude-border py-6 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-right">
            
            <div className="flex items-start gap-3 justify-start sm:justify-center">
              <PhoneCall className="h-6 w-6 text-nude-accent flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-nude-dark">پشتیبانی ۲۴/۷</h4>
                <p className="text-[11px] text-nude-muted mt-0.5">پشتیبانی همیشگی در تمام هفته</p>
              </div>
            </div>

            <div className="flex items-start gap-3 justify-start sm:justify-center">
              <ShieldCheck className="h-6 w-6 text-nude-accent flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-nude-dark">ضمانت اصالت کالا</h4>
                <p className="text-[11px] text-nude-muted mt-0.5">تضمین محصولات اورجینال زارا</p>
              </div>
            </div>

            <div className="flex items-start gap-3 justify-start sm:justify-center">
              <RefreshCw className="h-6 w-6 text-nude-accent flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-nude-dark">ضمانت بازگشت</h4>
                <p className="text-[11px] text-nude-muted mt-0.5">۷ روز مهلت تعویض بدون شرط</p>
              </div>
            </div>

            <div className="flex items-start gap-3 justify-start sm:justify-center">
              <Truck className="h-6 w-6 text-nude-accent flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-nude-dark">ارسال رایگان کل کشور</h4>
                <p className="text-[11px] text-nude-muted mt-0.5">برای کلیه خرید‌های بالای ۱.۵ میلیون</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
