import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { bentoImages } from '../assets/images';

interface BentoCategoriesProps {
  onSelectCategory: (category: 'men' | 'women' | 'kids' | 'accessories') => void;
}

// Drawing variants for the interactive vector frames
const vectorFrameVariants = {
  initial: { pathLength: 0, opacity: 0 },
  hover: { 
    pathLength: 1, 
    opacity: 0.85,
    transition: { duration: 0.85, ease: 'easeInOut' }
  }
};

export default function BentoCategories({ onSelectCategory }: BentoCategoriesProps) {
  
  const categories = [
    {
      id: 'women',
      title: 'کالکشن زنانـه',
      enTitle: 'WOMEN COLLECTION',
      descr: 'پیراهن‌های حریر، پالتوهای پشمی، بارانی‌های مدرن و استایل‌های خیابانی لوکس.',
      image: bentoImages.women,
      sizeClass: 'md:col-span-2 md:row-span-2 h-[450px] md:h-[620px]',
      btnStyle: 'border-nude-accent/30 text-[#FAF6F0] hover:bg-white/10 hover:border-white/50',
      tag: 'کالکشن برتر',
    },
    {
      id: 'men',
      title: 'کالکشن مردانـه',
      enTitle: 'MEN ATELIER',
      descr: 'کت‌وشلوارهای دست‌دوز، کت‌های پشمی کلاسیک و بافت‌های کشمیر مرغوب.',
      image: bentoImages.men,
      sizeClass: 'md:col-span-1 md:row-span-2 h-[300px] md:h-[620px]',
      btnStyle: 'border-nude-accent/30 text-[#FAF6F0] hover:bg-white/10 hover:border-white/50',
      tag: 'لوکس و جاودان',
    },
    {
      id: 'accessories',
      title: 'کفش و اکسسوری الیت',
      enTitle: 'FINE COUTURES',
      descr: 'کیف‌های چرم طبیعی سورت دست‌چین، عینک‌های لوکس و لوفرهای متمایز.',
      image: bentoImages.accessories,
      sizeClass: 'md:col-span-1 md:row-span-1 h-[280px]',
      btnStyle: 'border-nude-accent/30 text-[#FAF6F0] hover:bg-white/10 hover:border-white/50',
      tag: 'دست‌ساز',
    },
    {
      id: 'kids',
      title: 'کودک دلبند زارا کيدز',
      enTitle: 'ZARA KIDS LINE',
      descr: 'پیراهن‌های نخی و اورال‌های بسیار نرم و ضدحساسیت با رنگ‌های ارگانیک پاستلی.',
      image: bentoImages.kids,
      sizeClass: 'md:col-span-1 md:row-span-1 h-[280px]',
      btnStyle: 'border-nude-accent/30 text-[#FAF6F0] hover:bg-white/10 hover:border-white/50',
      tag: 'طبیعی و ایمن',
    }
  ];

  return (
    <section id="bento_categories_section" className="py-20 bg-nude-base font-sans rtl scroll-mt-20 border-b border-nude-border/50 relative overflow-hidden">
      
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-x-0 top-0 h-full w-full pointer-events-none opacity-20 z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.line 
            x1="10%" y1="0%" x2="10%" y2="100%" 
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="3 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          />
          <motion.line 
            x1="90%" y1="0%" x2="90%" y2="100%" 
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="3 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Modern section title and tagline */}
        <div className="text-right mb-12 sm:mb-16 relative">
          <p className="text-nude-accent text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 flex items-center justify-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-nude-accent animate-ping" />
            انتخاب بر اساس هویت استایل شما
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-nude-dark tracking-tight">
            دسته‌بندی‌های کلیدی زارا الیت
          </h2>
          
          <div className="relative mt-4 h-6 w-32">
            {/* Smooth drawing accent line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 10">
              <motion.path
                d="M 0 5 L 80 5 C 90 5, 95 8, 100 5"
                stroke="#A4856E"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              id={`bento_card_${cat.id}`}
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { y: 0 },
                hover: { y: -6, transition: { duration: 0.3 } }
              }}
              className={`relative overflow-hidden group cursor-pointer border border-nude-border rounded-sm bg-nude-card-light ${cat.sizeClass}`}
              onClick={() => onSelectCategory(cat.id as any)}
            >
              
              {/* Interactive Vector Tracing Double-Border overlay wrapping the crop */}
              <div className="absolute inset-3 pointer-events-none z-20 overflow-hidden">
                <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Outer delicate frame */}
                  <motion.rect
                    x="0"
                    y="0"
                    width="100"
                    height="100"
                    stroke="#FAF6F0"
                    strokeWidth="0.75"
                    fill="none"
                    variants={vectorFrameVariants}
                  />
                  {/* Inner detailed corners drawing */}
                  <motion.path
                    d="M 5,12 L 5,5 L 12,5 M 88,5 L 95,5 L 95,12 M 95,88 L 95,95 L 88,95 M 12,95 L 5,95 L 5,88"
                    stroke="#A4856E"
                    strokeWidth="1"
                    fill="none"
                    variants={vectorFrameVariants}
                  />
                </svg>
              </div>

              {/* Image with zoom effect */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-105 filter brightness-90 group-hover:brightness-75"
                />
                
                {/* Dark Vignette Overlay for elegance */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#231911]/90 via-[#231911]/25 to-transparent" />
                <div className="absolute inset-0 bg-[#231911]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Tag/Tagline at top right */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 bg-nude-base/95 backdrop-blur-md border border-nude-border text-nude-accent text-[10px] font-bold tracking-wide shadow-sm">
                <Sparkles className="h-3 w-3" />
                <span>{cat.tag}</span>
              </div>

              {/* Contents at bottom (aligned right in Persian) */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 flex flex-col justify-end text-right">
                
                <span className="text-[10px] font-mono text-nude-accent-light/90 tracking-[0.25em] mb-1.5 block">
                  {cat.enTitle}
                </span>
                
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-nude-accent transition-colors duration-300">
                  {cat.title}
                </h3>
                
                {/* Expandable/Revealable descriptions */}
                <p className="text-stone-200 text-xs sm:text-sm font-light mt-2 max-w-sm leading-relaxed opacity-95 line-clamp-2 md:line-clamp-none">
                  {cat.descr}
                </p>

                {/* Styled elegant button mimic */}
                <div className="mt-4 pt-4 border-t border-white/15">
                  <span className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold rounded-sm transition duration-300 ${cat.btnStyle}`}>
                    <span>ورود به کالکشن</span>
                    <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 hover:transition-transform" />
                  </span>
                </div>

              </div>

              {/* Ambient visual overlay border */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors duration-500 rounded-sm pointer-events-none" />

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
