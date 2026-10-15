import React from 'react';
import { motion } from 'motion/react';
import { Eye, Heart, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onNavigateToDetail?: (product: Product) => void;
  key?: React.Key | string | number;
}

export default function ProductCard({
  product,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
  onNavigateToDetail
}: ProductCardProps) {
  
  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'جدید': return 'bg-nude-accent text-[#FAF6F0] border-nude-border';
      case 'ویژه': return 'bg-nude-dark text-[#FAF6F0] border-nude-border';
      case 'پرفروش': return 'bg-nude-accent-light text-nude-dark border-nude-border';
      case 'حراج': return 'bg-rose-500/10 text-rose-700 border-rose-500/20';
      default: return 'bg-nude-panel text-nude-muted border-nude-border';
    }
  };

  return (
    <motion.div
      id={`product_card_${product.id}`}
      initial="initial"
      whileInView="view"
      whileHover="hover"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        initial: { opacity: 0, y: 15 },
        view: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        hover: { y: -3, transition: { duration: 0.3 } }
      }}
      className="group relative bg-nude-card border border-nude-border rounded-sm overflow-hidden flex flex-col justify-between text-right font-sans hover:bg-white hover:border-nude-accent/35 hover:shadow-[0_12px_45px_rgba(164,133,110,0.15)] transition-all duration-300"
    >
      
      {/* Dynamic corner sketch markings drawing on hovered card */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Top-Right and Bottom-Left modern corner accent drawing */}
          <motion.path
            d="M 2,10 L 2,2 L 10,2"
            stroke="#A4856E"
            strokeWidth="0.8"
            fill="none"
            variants={{
              initial: { pathLength: 0 },
              hover: { pathLength: 1, transition: { duration: 0.6, ease: 'easeOut' } }
            }}
          />
          <motion.path
            d="M 98,90 L 98,98 L 90,98"
            stroke="#A4856E"
            strokeWidth="0.8"
            fill="none"
            variants={{
              initial: { pathLength: 0 },
              hover: { pathLength: 1, transition: { duration: 0.6, ease: 'easeOut' } }
            }}
          />
        </svg>
      </div>

      {/* Product Image Area with Hover Zoom */}
      <div 
        onClick={() => onNavigateToDetail?.(product)}
        className={`relative aspect-[3/4] overflow-hidden bg-nude-panel ${
          onNavigateToDetail ? 'cursor-pointer' : ''
        }`}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-104 filter brightness-[0.98] group-hover:brightness-95"
        />

        {/* Ambient Dark Overlay on image hover */}
        <div className="absolute inset-0 bg-nude-dark/0 group-hover:bg-nude-dark/10 transition-colors duration-300" />

        {/* Floating Tags (Lollipop design) */}
        {product.tag && (
          <div className="absolute top-3 right-3 z-10">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold border ${getTagColor(product.tag)} shadow-sm backdrop-blur-md`}>
              <Sparkles className="h-2.5 w-2.5" />
              {product.tag}
            </span>
          </div>
        )}

        {/* Action icons hidden overlay, appears with sliding up motion on hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-nude-dark/95 via-nude-dark/60 to-transparent z-10 flex flex-col gap-2 justify-center">
          
          <div className="flex gap-2 w-full">
            {/* Quick View Button */}
            <button
              id={`btn_quick_view_${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-nude-dark hover:bg-[#FAF6F0] px-4 py-2.5 text-xs font-bold rounded-sm transition duration-300 cursor-pointer shadow-sm"
            >
              <Eye className="h-4 w-4" />
              <span>مشاهده سریع</span>
            </button>

            {/* Quick Heart Wishlist toggle */}
            <button
              id={`btn_heart_toggle_${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product);
              }}
              className={`p-2.5 rounded-sm border cursor-pointer transition ${
                isWishlisted 
                  ? 'bg-rose-500 border-rose-500 text-white hover:bg-rose-600' 
                  : 'bg-[#19130F] border-nude-border text-white hover:text-nude-accent'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {onNavigateToDetail && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNavigateToDetail(product);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-nude-accent text-white hover:bg-nude-hover py-2.5 text-[10px] font-black rounded-sm transition duration-300 cursor-pointer shadow-md uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>مشاهده صفحه انفرادی و بررسی ۳۶۰°</span>
            </button>
          )}

        </div>
        
        {/* Out of stock tag */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-nude-dark/80 backdrop-blur-[2px] flex items-center justify-center">
            <span className="border border-nude-border text-[#FAF6F0] font-bold px-6 py-2.5 text-xs uppercase tracking-widest bg-nude-dark">
              ناموجود در انبار
            </span>
          </div>
        )}

      </div>

      {/* Product Information details */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between gap-3 bg-nude-card">
        
        <div className="space-y-1">
          {/* Category subtitle in En font */}
          <span className="text-[10px] font-mono text-nude-muted tracking-[0.2em] uppercase">
            {product.enName}
          </span>
          
          <h3 className="text-sm sm:text-base font-bold text-nude-dark group-hover:text-nude-accent transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>
        </div>

        {/* Rating and Price row */}
        <div className="flex items-center justify-between pt-2 border-t border-nude-border/50">
          
          {/* Ratings */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-nude-muted">{product.rating}</span>
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          </div>

          {/* Price display (supports original vs discount tags) */}
          <div className="flex flex-col items-end">
            {product.discountPrice ? (
              <>
                <span className="text-rose-700 text-sm sm:text-base font-black font-price">
                  {formatPrice(product.discountPrice)}{' '}
                  <span className="text-[10px] font-light font-sans tracking-normal">تومان</span>
                </span>
                <span className="text-[10px] text-nude-muted line-through font-price">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-nude-dark text-sm sm:text-base font-black font-price">
                {formatPrice(product.price)}{' '}
                <span className="text-[11px] font-light text-nude-muted font-sans tracking-normal">تومان</span>
              </span>
            )}
          </div>

        </div>

      </div>

    </motion.div>
  );
}
