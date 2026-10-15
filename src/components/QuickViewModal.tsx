import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingBag, Check, ShieldCheck, HelpCircle, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, ColorOption } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: ColorOption, qty: number) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart
}: QuickViewModalProps) {
  
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0] || { name: '', value: '' });
  const [quantity, setQuantity] = useState(1);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);
  
  // 360 Viewer active frame state
  const [view360FrameIndex, setView360FrameIndex] = useState(0);
  const [is360Mode, setIs360Mode] = useState(false);


  const currentMainImage = is360Mode && product.views360 && product.views360.length > 0
    ? product.views360[view360FrameIndex]
    : selectedImage;

  const handleAddToCartSubmit = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setIsAddedSuccess(true);
    setTimeout(() => {
      setIsAddedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div id="quickview_modal_overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto rtl text-right" data-lenis-prevent>
        
        {/* Backdrop glassmorphic cover */}
        <motion.div
          id="modal_backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#231911]/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Window Sheet */}
        <motion.div
          id="modal_window"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-5xl bg-nude-card border border-nude-border rounded-sm shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-none overflow-y-auto"
        >
          
          {/* Close Action corner button */}
          <button
            id="modal_close_btn"
            onClick={onClose}
            className="absolute top-4 left-4 z-20 p-2 text-nude-muted hover:text-nude-dark bg-nude-base/80 rounded-full border border-nude-border cursor-pointer hover:border-nude-accent transition shadow-sm"
          >
            <X className="h-5 w-5" />
          </button>

          {/* RIGHT COLUMN: Image Slider / 360 viewer (Takes 5 cols on large screens) */}
          <div className="md:col-span-6 bg-nude-panel p-6 flex flex-col justify-between items-center relative min-h-[350px] md:min-h-[500px]">
            
            {/* Mode selection switches for Standard vs 360 Viewer */}
            {product.views360 && product.views360.length > 0 && (
              <div className="absolute top-6 right-6 z-10 flex gap-2">
                <button
                  onClick={() => setIs360Mode(false)}
                  className={`px-3 py-1 text-[11px] font-bold border transition rounded-sm cursor-pointer ${
                    !is360Mode 
                      ? 'bg-nude-accent text-white border-nude-accent' 
                      : 'bg-nude-base border-nude-border text-nude-muted hover:text-nude-dark shadow-sm'
                  }`}
                >
                  تصاویر آلبوم
                </button>
                <button
                  onClick={() => {
                    setIs360Mode(true);
                    setSelectedImage(product.images[0]); // Reset
                  }}
                  className={`px-3 py-1 text-[11px] font-bold border transition rounded-sm cursor-pointer flex items-center gap-1.5 ${
                    is360Mode 
                      ? 'bg-nude-accent text-white border-nude-accent' 
                      : 'bg-nude-base border-nude-border text-nude-muted hover:text-nude-dark shadow-sm'
                  }`}
                >
                  <RefreshCw className="h-3 w-3 animate-spin duration-[4000ms]" />
                  <span>نمای چرخشی ۳۶۰°</span>
                </button>
              </div>
            )}

            {/* Main view container */}
            <div className="w-full flex-grow flex items-center justify-center relative py-6">
              <motion.img
                key={currentMainImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={currentMainImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[380px] md:max-h-[460px] object-contain object-center rounded-sm transition-transform"
              />
            </div>

            {/* Rotative angle slider handles or Album thumbnail strips */}
            {is360Mode && product.views360 && product.views360.length > 0 ? (
              <div className="w-full space-y-3 pb-2 px-4">
                <div className="flex justify-between items-center text-xs text-nude-muted">
                  <span className="font-mono text-center">۳۶۰° INTERACTIVE SPEC</span>
                  <span>برا چرخاندن لباس دکمه یا اسلایدر را بچرخانید</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setView360FrameIndex((prev) => (prev > 0 ? prev - 1 : product.views360!.length - 1))}
                    className="p-2 border border-nude-border rounded-full text-nude-muted hover:text-nude-dark bg-nude-base hover:bg-nude-card cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  
                  {/* Slider Control */}
                  <input
                    type="range"
                    min="0"
                    max={product.views360.length - 1}
                    value={view360FrameIndex}
                    onChange={(e) => setView360FrameIndex(parseInt(e.target.value))}
                    className="w-full accent-nude-accent cursor-ew-resize bg-nude-border rounded-lg appearance-none h-1.5 focus:outline-none"
                  />
                  
                  <button
                    onClick={() => setView360FrameIndex((prev) => (prev + 1) % product.views360!.length)}
                    className="p-2 border border-nude-border rounded-full text-nude-muted hover:text-nude-dark bg-nude-base hover:bg-nude-card cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                </div>
                
                <p className="text-center text-[10px] text-nude-accent font-semibold">انتقال زاویه با دستگیره</p>
              </div>
            ) : (
              // Thumbnail strip for standard images
              <div className="flex gap-2.5 overflow-x-auto pb-1 max-w-full">
                {product.images.map((img) => (
                  <button
                    key={img}
                    onClick={() => {
                       setSelectedImage(img);
                       setIs360Mode(false);
                    }}
                    className={`h-14 w-14 rounded-sm border overflow-hidden flex-shrink-0 transition ${
                      selectedImage === img && !is360Mode 
                        ? 'border-nude-accent shadow-sm' 
                        : 'border-nude-border hover:border-nude-accent/60 bg-nude-base'
                    }`}
                  >
                    <img src={img} alt="album thumb" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* LEFT COLUMN: Detailed options, buy checkout (Takes 6 cols) */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between font-sans bg-nude-card">
            
            <div className="space-y-6">
              
              {/* Star Rating & Category title */}
              <div className="flex items-center justify-between">
                <span className="text-nude-accent text-xs font-mono tracking-widest font-semibold uppercase">{product.enName}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-nude-muted">{product.rating}</span>
                </div>
              </div>

              {/* Title & tags */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-black text-nude-dark leading-snug">{product.name}</h2>
                <div className="flex flex-wrap gap-2 text-xs">
                  {product.material && (
                    <span className="px-2.5 py-0.5 bg-nude-panel text-nude-muted rounded-sm border border-nude-border/40">
                      جنس: {product.material}
                    </span>
                  )}
                  {product.tag && (
                    <span className="px-2.5 py-0.5 bg-nude-accent-light text-nude-accent rounded-sm font-bold border border-nude-border">
                      برچسب: {product.tag}
                    </span>
                  )}
                </div>
              </div>

              {/* Toman Prices */}
              <div className="bg-[#FAF6F0] p-4 border border-nude-border rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-nude-muted">قیمت خرید ویژه:</span>
                  <div className="text-left">
                    {product.discountPrice ? (
                      <div className="space-y-1">
                        <p className="text-rose-700 text-xl sm:text-2xl font-black font-price">
                          {formatPrice(product.discountPrice)}{' '}
                          <span className="text-xs text-nude-muted font-normal font-sans tracking-normal">تومان</span>
                        </p>
                        <p className="text-sm text-nude-muted/65 line-through font-price">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                    ) : (
                      <p className="text-nude-dark text-xl sm:text-2xl font-black font-price">
                        {formatPrice(product.price)}{' '}
                        <span className="text-xs text-nude-muted font-normal font-sans tracking-normal">تومان</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <p className="text-nude-muted text-xs sm:text-sm leading-relaxed font-light font-sans">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-nude-dark font-bold">ساز و قواره تنخور:</span>
                  <button className="text-nude-accent hover:underline flex items-center gap-1 font-bold text-[11px]">
                    <HelpCircle className="h-3.5 w-3.5" />
                    راهنمای اندازه‌گیری سایزبندی زارا
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 min-w-[40px] text-xs font-bold font-semibold border transition rounded-sm cursor-pointer ${
                        selectedSize === s 
                          ? 'bg-nude-accent text-white border-nude-accent' 
                          : 'bg-nude-base border-nude-border text-nude-muted hover:border-nude-accent hover:text-nude-dark shadow-sm'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors Option Circle Selection */}
              <div className="space-y-2.5">
                <span className="text-nude-dark text-xs font-bold block">رنگ‌های پیشنهادی لوکیار:</span>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      className={`group relative flex items-center gap-2 p-1 border rounded-full cursor-pointer transition ${
                        selectedColor.name === c.name 
                          ? 'bg-nude-accent-light border-nude-accent' 
                          : 'bg-nude-panel border-nude-border hover:border-nude-accent/60'
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-full border border-black/40 flex-shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: c.value }}
                      >
                        {selectedColor.name === c.name && (
                          <Check className="h-3 w-3 text-white mix-blend-difference" />
                        )}
                      </span>
                      <span className="text-nude-dark text-xs pl-2 pr-1 font-medium">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Incrementor selector */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-nude-dark text-xs font-bold whitespace-nowrap">تعداد:</span>
                <div className="flex items-center border border-nude-border rounded-sm bg-nude-base shadow-sm">
                  <button
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    className="px-3 py-1.5 text-nude-muted hover:text-nude-dark cursor-pointer font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm text-nude-dark font-black font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-nude-muted hover:text-nude-dark cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Bottom Actions Frame */}
            <div className="mt-8 pt-6 border-t border-nude-border space-y-4">
              
              {isAddedSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3.5 rounded-sm text-center text-xs font-bold flex items-center justify-center gap-2.5 shadow-sm"
                >
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span>محصول با موفقیت به سبد خریدِ زارا الیت اضافه گردید.</span>
                </motion.div>
              ) : (
                <button
                  id="modal_add_cart_submit"
                  onClick={handleAddToCartSubmit}
                  disabled={!product.inStock}
                  className={`w-full inline-flex items-center justify-center gap-3 p-4 font-bold rounded-sm tracking-wide transition cursor-pointer ${
                    product.inStock
                      ? 'bg-nude-accent hover:bg-nude-hover text-white hover:shadow-lg hover:shadow-nude-accent/20 shadow-md duration-300'
                      : 'bg-nude-panel text-nude-muted border border-nude-border cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>{product.inStock ? 'افزودن به سبد خریـد الیـت' : 'پایان موجودی انبار'}</span>
                </button>
              )}

              {/* Guarantees small lines */}
              <div className="grid grid-cols-2 gap-4 pt-1 text-[10px] text-nude-muted">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-nude-accent" />
                  <span>ضمانت تطابق ۱۰۰٪ کالکشن</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 text-nude-accent" />
                  <span>تعویض آسان قواره شلوار و کت</span>
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
