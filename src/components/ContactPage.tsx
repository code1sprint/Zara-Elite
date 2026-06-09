import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  PhoneCall, 
  Clock, 
  Mail, 
  Sparkles, 
  Check, 
  Calendar, 
  User, 
  PhoneCall as PhoneIcon, 
  Scissors, 
  Coffee, 
  Gift 
} from 'lucide-react';

export default function ContactPage() {
  // Booking Form State
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-06-15');
  const [selectedSlot, setSelectedSlot] = useState('16:00 - 17:30');
  const [selectedInterest, setSelectedInterest] = useState<'men' | 'women' | 'accessories' | 'all'>('all');
  const [bookedReceipt, setBookedReceipt] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '10:30 - 12:00 صبح',
    '13:00 - 14:30 ظهر',
    '15:00 - 16:30 عصر',
    '17:00 - 18:30 غروب',
    '19:00 - 20:30 شب'
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userPhone.trim()) {
      alert('لطفاً نام و شماره همراه خود را جهت صدور کارت VIP وارد فرمایید.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate premium backend generation latency
    setTimeout(() => {
      const generatedCode = 'ZR-EL-' + Math.floor(100000 + Math.random() * 900000);
      setBookedReceipt({
        code: generatedCode,
        name: userName,
        phone: userPhone,
        date: bookingDate,
        slot: selectedSlot,
        interest: selectedInterest === 'men' ? 'لاین مردانه' : selectedInterest === 'women' ? 'لاین زنانه' : selectedInterest === 'accessories' ? 'لاین اکسسوری' : 'کل مجموعه الیت'
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-nude-base font-sans rtl text-right py-14 relative overflow-hidden"
    >
      
      {/* Background elegant draftings & curves */}
      <div className="absolute inset-0 pointer-events-none opacity-25 z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.circle
            cx="15%" cy="80%" r="220"
            stroke="#A4856E" strokeWidth="0.5" strokeDasharray="3 6" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2 }}
          />
          <motion.line
            x1="50%" y1="0%" x2="50%" y2="100%"
            stroke="#A4856E" strokeWidth="0.3" strokeDasharray="5 10"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-3xl mb-16">
          <span className="text-nude-accent text-xs tracking-[0.3em] font-extrabold uppercase flex items-center justify-start gap-1.5">
            <Sparkles className="h-4 w-4 text-nude-accent" />
            <span>ZARA ELITE ATELIER & SALON</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-nude-dark leading-none">
            ارتباط با آتلیه و رزرو وقت پرو حضوری
          </h1>
          <p className="text-xs sm:text-sm text-nude-muted font-light leading-relaxed max-w-2xl">
            آتلیه و بوتیک مرکزی پاسداران زارا الیت، محیطی استثنایی و مجلل جهت لمس فیزیکی پارچه‌ها به دور از شلوغی‌های شهری است. شما می‌توانید با هماهنگی قبلی، یک میز مشاوره اختصاصی با کارشناسان مد ما به رایگان ثبت فرمایید.
          </p>
        </div>

        {/* Master Double Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* RIGHT COLUMN: Contact info & Stylized Map (Takes 5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white border border-nude-border p-6 sm:p-8 rounded-sm space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-nude-dark border-b border-nude-border/60 pb-3 flex items-center gap-2">
                <span>اطلاعات تماس گالری مرکزی</span>
              </h3>

              <div className="space-y-4">
                
                {/* Single coord row */}
                <div className="flex items-start gap-3 text-xs leading-relaxed text-right">
                  <div className="h-8 w-8 rounded bg-[#FAF6F0] border border-nude-border flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4 text-nude-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-nude-dark mb-0.5">آدرس حضوری آتلیه</h4>
                    <p className="text-nude-muted font-light">تهران، پاسداران، نبش بوستان چهارم، پلاک ۱۸۰، طبقه اول گالری الیت</p>
                  </div>
                </div>

                {/* Single coord row */}
                <div className="flex items-start gap-3 text-xs leading-relaxed text-right">
                  <div className="h-8 w-8 rounded bg-[#FAF6F0] border border-nude-border flex items-center justify-center shrink-0">
                    <PhoneCall className="h-4 w-4 text-nude-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-nude-dark mb-0.5">تماس تلفنی مستقیم و واتس‌اپ</h4>
                    <p className="text-nude-muted font-light font-mono">۰۲۱-۹۱۰۰۲۴۲۴ | ۹۸-۹۱۲۳۴۵۶۷۸۹+</p>
                  </div>
                </div>

                {/* Single coord row */}
                <div className="flex items-start gap-3 text-xs leading-relaxed text-right">
                  <div className="h-8 w-8 rounded bg-[#FAF6F0] border border-nude-border flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4 text-nude-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-nude-dark mb-0.5">ساعات فعالیت سرویس فیتینگ</h4>
                    <p className="text-nude-muted font-light">همه روزه از ۱۰:۳۰ صبح الی ۲۱:۳۰ شب (جمعه‌ها از ۱۶:۰۰ تا ۲۱:۳۰)</p>
                  </div>
                </div>

                {/* Single coord row */}
                <div className="flex items-start gap-3 text-xs leading-relaxed text-right">
                  <div className="h-8 w-8 rounded bg-[#FAF6F0] border border-nude-border flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4 text-nude-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-nude-dark mb-0.5">مکاتبه رسمی و استخدام آتلیه</h4>
                    <p className="text-nude-muted font-light font-mono">boutique@zaraelite.com | jobs@zaraelite.com</p>
                  </div>
                </div>

              </div>
            </div>

            {/* HIGH-STYLE GRAPHIC MAP VECTOR MOCKUP */}
            <div className="bg-[#FAF6F0] border border-nude-border p-6 rounded-sm relative shadow-sm overflow-hidden text-center min-h-[260px] flex flex-col justify-between">
              
              <div className="absolute top-2 left-2 pointer-events-none opacity-40">
                <span className="text-[9px] font-mono font-black text-nude-accent">GPS: 35.7584° N, 51.4601° E</span>
              </div>

              <div>
                <h4 className="text-xs font-black text-nude-dark mb-1">نقشه شماتیک حریم بوتیک مرکزی زارا الیت</h4>
                <p className="text-[10px] text-nude-muted font-light">تهران - خیابان بوستان چهارم پاسداران</p>
              </div>

              {/* Vector representation of roads / target */}
              <div className="relative py-6 max-w-xs mx-auto flex items-center justify-center">
                <svg className="w-48 h-28" viewBox="0 0 100 60">
                  {/* Grid Roads */}
                  <line x1="0" y1="20" x2="100" y2="20" stroke="#d2b48c" strokeWidth="2" strokeDasharray="1 2" />
                  <line x1="0" y1="45" x2="100" y2="45" stroke="#d2b48c" strokeWidth="1" />
                  <line x1="45" y1="0" x2="45" y2="60" stroke="#d2b48c" strokeWidth="2.5" />
                  <line x1="75" y1="0" x2="75" y2="60" stroke="#d2b48c" strokeWidth="1" />
                  
                  {/* Labels */}
                  <text x="5" y="15" fill="#A4856E" fontSize="3" fontFamily="sans-serif" fontWeight="bold">بزرگراه صدر</text>
                  <text x="49" y="55" fill="#A4856E" fontSize="3" fontFamily="sans-serif" fontWeight="bold" transform="rotate(-90 49 55)">خیابان پاسداران</text>
                  <text x="5" y="40" fill="#A4856E" fontSize="3" fontFamily="sans-serif">جنت چهارم</text>

                  {/* Boutitque Target Indicator pulsing */}
                  <motion.circle
                    cx="45" cy="30" r="4.5"
                    fill="rgba(164, 133, 110, 0.4)"
                    animate={{ r: [3.5, 7.5, 3.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <circle cx="45" cy="30" r="2.5" fill="#19130F" />
                  <circle cx="45" cy="30" r="1" fill="#FAF6F0" />
                </svg>

                {/* Bubble info on target */}
                <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 bg-[#19130F] text-white p-2 rounded shadow text-[9px] font-sans border border-nude-border w-24 leading-normal z-10 text-right">
                  <p className="font-black text-rose-350">شعبه مرکزی الیت</p>
                  <p className="text-[8px] text-neutral-300">طبقه فوقانی ویترین زارا</p>
                </div>
              </div>

              <p className="text-[10px] text-nude-muted font-light leading-relaxed">
                * پارکینگ اختصاصی VIP مجهز به سیستم پارکبان جهت رفاه مشتریان سه‌شنبه‌ها و پنجشنبه‌ها تدارک دیده شده است.
              </p>
            </div>

          </div>

          {/* LEFT COLUMN: Booking Engine VIP pass creator (Takes 7 cols) */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              {!bookedReceipt ? (
                
                // Form input display
                <motion.div
                  key="form-booking"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-white border border-nude-border p-6 sm:p-8 rounded-sm space-y-6 shadow-sm relative text-right"
                >
                  <div className="absolute top-4 left-4 text-xs font-bold text-nude-accent flex items-center gap-1.5 grayscale shrink-0">
                    <Scissors className="h-4 w-4" />
                    <span>VIP STYLING LOUNGE</span>
                  </div>

                  <h3 className="text-xl font-bold text-nude-dark border-b border-nude-border/50 pb-3 flex items-center gap-2">
                    <span>ثبت وقت مشاوره استایلینگ و پرو شخصی</span>
                  </h3>

                  <p className="text-xs text-nude-muted font-light leading-relaxed">
                    با رزرو وقت پرو انفرادی، یک لاین رختکن مجلل با آینه‌های قدی چند ضلعی، کاتالوگ‌های خام زارا الیت و پذیرایی رایگان قهوه لاته در اختیار شما یا همراه‌تان خواهد بود.
                  </p>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    
                    {/* Double name/phone input row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1.5 rtl">
                        <label className="text-xs font-bold text-[#231911] block">نام و نام خانوادگی:</label>
                        <div className="relative">
                          <User className="absolute right-3.5 top-3 h-4 w-4 text-nude-muted" />
                          <input
                            type="text"
                            required
                            placeholder="مثال: مریم محمدی"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="bg-[#FAF6F0] border border-nude-border focus:border-nude-accent focus:bg-white text-xs w-full py-2.5 pr-10 pl-4 rounded-sm outline-none transition"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 rtl">
                        <label className="text-xs font-bold text-[#231911] block">شماره همراه (پیامک تاییدیه):</label>
                        <div className="relative font-mono text-left">
                          <PhoneIcon className="absolute right-3.5 top-3 h-4 w-4 text-nude-muted" />
                          <input
                            type="tel"
                            required
                            placeholder="09121234567"
                            value={userPhone}
                            onChange={(e) => setUserPhone(e.target.value)}
                            className="bg-[#FAF6F0] border border-nude-border focus:border-nude-accent focus:bg-white text-xs w-full py-2.5 pr-10 pl-4 rounded-sm outline-none transition text-right"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Double select row date/slot */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#231911] block">تاریخ حضور در آتلیه:</label>
                        <div className="relative">
                          <Calendar className="absolute right-3.5 top-3 h-4 w-4 text-nude-muted" />
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="bg-[#FAF6F0] border border-nude-border focus:border-nude-accent focus:bg-white text-xs w-full py-2.5 pr-10 pl-4 rounded-sm outline-none transition font-mono"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#231911] block">سانس مورد علاقه مشاوره:</label>
                        <select
                          value={selectedSlot}
                          onChange={(e) => setSelectedSlot(e.target.value)}
                          className="bg-[#FAF6F0] border border-nude-border focus:border-nude-accent text-xs w-full p-2.5 rounded-sm outline-none transition cursor-pointer"
                        >
                          {timeSlots.map((sl) => (
                            <option key={sl} value={sl}>{sl}</option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Tag of interest */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#231911] block">علاقه‌مند به پرو کدام زیرمجموعه هستید؟</label>
                      <div className="flex gap-3">
                        {[
                          { id: 'all', label: 'تمامی بخش‌ها' },
                          { id: 'women', label: 'کوک و بارانی زنانه' },
                          { id: 'men', label: 'کت و البسه مردانه' },
                          { id: 'accessories', label: 'کفش و اکسسوری الیت' }
                        ].map((interest) => (
                          <button
                            type="button"
                            key={interest.id}
                            onClick={() => setSelectedInterest(interest.id as any)}
                            className={`px-3.5 py-2.5 text-[11px] font-bold border rounded-sm cursor-pointer transition ${
                              selectedInterest === interest.id
                                ? 'bg-[#19130F] text-white border-[#19130F]'
                                : 'bg-[#FAF6F0] border-nude-border text-nude-dark hover:border-nude-accent'
                            }`}
                          >
                            {interest.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-[10px] text-nude-muted font-light leading-normal bg-[#FAF6F0] p-4 border border-nude-border rounded">
                      <div className="flex items-center gap-1">
                        <Coffee className="h-3.5 w-3.5 text-nude-accent" />
                        <span>سرو پذیرایی لاته الیت</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Gift className="h-3.5 w-3.5 text-nude-accent" />
                        <span>عطر هدیه جیبی برند</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 text-nude-accent" />
                        <span>مشاور انفرادی فیتینگ</span>
                      </div>
                    </div>

                    {/* Submit action */}
                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4.5 bg-[#19130F] hover:bg-nude-hover text-[#FAF6F0] hover:text-white transition duration-300 font-extrabold text-xs tracking-wider rounded-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-neutral-300"
                      >
                        {isSubmitting ? (
                          <span>در حال تخصیص کد VIP و ارسال پیامک...</span>
                        ) : (
                          <>
                            <Sparkles className="h-4.5 w-4.5 text-nude-accent animate-spin-slow" />
                            <span>رزرو آنی وقت و صدور کارت الکترونیک طلایی</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </motion.div>
              ) : (
                
                // VIP booked confirmation card rendering dynamically
                <motion.div
                  key="receipt-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#19130F] border-2 border-[#A4856E]/45 p-6 sm:p-10 text-white rounded-sm space-y-6 text-center select-none shadow-xl relative"
                >
                  
                  {/* Outer double border detailing */}
                  <div className="absolute inset-4 pointer-events-none border border-[#A4856E]/20" />

                  {/* Stars / Crown layout header */}
                  <div className="space-y-2">
                    <div className="mx-auto h-12 w-12 rounded-full border border-[#A4856E] flex items-center justify-center bg-[#FAF6F0]/5">
                      <Sparkles className="h-6 w-6 text-[#A4856E]" />
                    </div>
                    <h3 className="text-[#A4856E] font-serif tracking-[0.3em] font-black text-xs uppercase">ZARA ELITE VIP PASS</h3>
                    <h2 className="text-xl sm:text-2xl font-black text-[#FAF6F0]">عضو گرانقدر، پذیرش شما تایید شد</h2>
                    <p className="text-[10px] text-neutral-400 font-light max-w-sm mx-auto leading-relaxed">
                      کارت طلایی ورود به سالن پرو انفرادی و فیتینگ فصلی برای شماره همراه شما با مشخصات زیر پیامک گردید.
                    </p>
                  </div>

                  {/* Golden Client Ticket */}
                  <div className="bg-gradient-to-tr from-[#19130F] to-[#2D241C] border border-[#a4856e]/50 p-6 rounded relative max-w-sm mx-auto text-right space-y-4">
                    
                    {/* VIP Watermark */}
                    <div className="absolute top-2 left-4 opacity-5 pointer-events-none select-none text-9xl font-serif font-black italic">
                      VIP
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-[#A4856E] border-b border-[#A4856E]/20 pb-2">
                      <span className="font-bold">آتلیه پاسداران - سالن پرو طلایی</span>
                      <span className="font-mono">{bookedReceipt.code}</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      
                      <div className="flex justify-between">
                        <span className="text-neutral-450 font-light">نام میهمان VIP:</span>
                        <span className="font-black text-[#FAF6F0]">{bookedReceipt.name}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-450 font-light">شماره همراه میهمان:</span>
                        <span className="font-mono text-[#FAF6F0]">{bookedReceipt.phone}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-450 font-light">تاریخ رزرو شده:</span>
                        <span className="font-bold text-[#FAF6F0]">{bookedReceipt.date}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-450 font-light">سانس دقیق حضور:</span>
                        <span className="font-bold text-[#A4856E]">{bookedReceipt.slot}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-450 font-light">لاین انتخابی علاقه:</span>
                        <span className="font-light text-neutral-300">{bookedReceipt.interest}</span>
                      </div>

                    </div>

                    {/* Mock barcode lines visual */}
                    <div className="pt-4 border-t border-[#A4856E]/20 flex flex-col items-center justify-center gap-1">
                      <div className="h-6 w-full max-w-[180px] flex gap-1 justify-center opacity-70">
                        {Array.from({ length: 18 }).map((_, b) => (
                          <div 
                            key={b} 
                            style={{ width: b % 3 === 0 ? '3px' : b % 2 === 0 ? '1px' : '2px' }} 
                            className="bg-white h-full" 
                          />
                        ))}
                      </div>
                      <span className="text-[8px] font-mono tracking-widest text-[#A4856E]">{bookedReceipt.code}</span>
                    </div>

                  </div>

                  <div className="pt-4 max-w-sm mx-auto">
                    <button
                      onClick={() => {
                        setUserName('');
                        setBookedReceipt(null);
                      }}
                      className="px-6 py-2.5 bg-[#FAF6F0] hover:bg-white text-nude-dark font-extrabold text-xs rounded-sm transition cursor-pointer w-full"
                    >
                      ثبت یک رزرو وقت فیتینگ مجدد
                    </button>
                    <p className="text-[9px] text-neutral-500 font-light leading-normal mt-2">
                      * جهت هرگونه لغو یا جابجایی زمان حضور، حداکثر تا ۲۴ ساعت قبل با پیشخوان مرکزی به شماره ۰۲۱-۹۱۰۰۲۴۲۴ تماس حاصل بفرمایید.
                    </p>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>

    </motion.div>
  );
}
