import React, { useState } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product } from '../types';

interface HeaderProps {
  cart: CartItem[];
  wishlist: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  activePage: 'home' | 'products' | 'galleries' | 'contact' | 'product-detail';
  onPageChange: (page: 'home' | 'products' | 'galleries' | 'contact') => void;
}

export default function Header({
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  activePage,
  onPageChange
}: HeaderProps) {
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const menuPages = [
    { label: 'صفحه نخست', value: 'home' as const },
    { label: 'البسه و محصولات الیت', value: 'products' as const },
    { label: 'ژورنال گالری‌ها', value: 'galleries' as const },
    { label: 'رزرو نوبت حضوری پاسداران', value: 'contact' as const }
  ];

  return (
    <>
      <header id="main_header" className="sticky top-0 z-50 w-full bg-nude-base/85 backdrop-blur-md border-b border-nude-border/60 rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Right: Toggle Button & Logo */}
            <div className="flex items-center gap-4">
              <button
                id="mobile_menu_btn"
                className="md:hidden text-nude-muted hover:text-nude-dark transition cursor-pointer"
                onClick={() => setIsOpenMobileMenu(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
              
              {/* Logo in Elegant Serif Display */}
              <div 
                id="logo_container" 
                onClick={() => onPageChange('home')}
                className="cursor-pointer tracking-widest text-[#231911] transition hover:opacity-90 flex items-center gap-3 pr-2"
              >
                {/* Micro interactive drawing logo vector ornament */}
                <div id="header_logo_vector" className="relative w-9 h-9 select-none hidden sm:block">
                  <svg className="w-full h-full" viewBox="0 0 40 40">
                    {/* Concentric subtle circles drawing on load/hover */}
                    <motion.circle
                      cx="20"
                      cy="20"
                      r="16"
                      stroke="#A4856E"
                      strokeWidth="0.8"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      whileHover={{ scale: 1.08 }}
                    />
                    <motion.circle
                      cx="20"
                      cy="20"
                      r="12"
                      stroke="#A4856E"
                      strokeWidth="0.4"
                      strokeDasharray="2 2"
                      fill="none"
                      initial={{ pathLength: 0, rotate: 0 }}
                      animate={{ pathLength: 1, rotate: 180 }}
                      transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
                    />
                    <motion.path
                      d="M 14,20 L 26,20 M 20,14 L 20,26"
                      stroke="#A4856E"
                      strokeWidth="0.6"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                    />
                    <motion.circle
                      cx="20"
                      cy="20"
                      r="2.5"
                      fill="#A4856E"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 }}
                    />
                  </svg>
                </div>

                <div className="flex flex-col items-start leading-none pr-0.5">
                  <h1 className="text-3xl font-serif font-black tracking-widest leading-none text-[#231911]">ZARA</h1>
                  <span className="text-[10px] font-sans font-medium tracking-[0.3em] uppercase text-nude-accent">ELITE</span>
                </div>
              </div>
            </div>

            {/* Middle: Desktop Navigation Items */}
            <nav id="desktop_nav" className="hidden md:flex items-center gap-6 lg:gap-10 text-xs sm:text-sm font-normal text-nude-muted">
              {menuPages.map((item) => (
                <button
                  key={item.value}
                  id={`nav_link_${item.value}`}
                  onClick={() => onPageChange(item.value)}
                  className={`relative cursor-pointer transition py-2 hover:text-nude-dark duration-300 font-extrabold ${
                    activePage === item.value 
                      ? 'text-nude-accent' 
                      : ''
                  }`}
                >
                  {item.label}
                  {activePage === item.value && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-nude-accent"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Left: Utility Icons (Cart, Wishlist, User, Search) */}
            <div id="header_actions" className="flex items-center gap-4 sm:gap-6">
              
              {/* Search Icon */}
              <button
                id="btn_search"
                className="text-nude-muted hover:text-nude-dark transition p-2 cursor-pointer"
                onClick={() => setIsSearchOpen(prev => !prev)}
              >
                <Search className="h-5 w-5" />
              </button>

              {/* User Account Mock Button */}
              <button
                id="btn_user"
                className="hidden sm:inline-flex text-nude-muted hover:text-nude-dark transition p-2 cursor-pointer group relative"
              >
                <User className="h-5 w-5" />
                <span className="absolute bottom-[-24px] left-1/2 transform -translate-x-1/2 bg-nude-panel border border-nude-border text-[10px] text-nude-muted px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                  حساب کاربری
                </span>
              </button>

              {/* Wishlist Heart Icon with counter */}
              <button
                id="btn_wishlist"
                onClick={onOpenWishlist}
                className="text-nude-muted hover:text-rose-600 transition p-2 cursor-pointer relative"
              >
                <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-rose-500 text-rose-550' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Cart Icon with dynamic counter */}
              <button
                id="btn_cart"
                onClick={onOpenCart}
                className="bg-nude-accent-light hover:bg-nude-accent/25 text-nude-accent hover:text-nude-dark border border-nude-border p-2.5 rounded-full transition relative cursor-pointer flex items-center justify-center"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 ? (
                  <span className="absolute -top-1 -right-1 bg-nude-accent text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                ) : (
                  <span className="absolute -top-1 -right-1 bg-nude-panel text-nude-muted text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold border border-nude-border">
                    ۰
                  </span>
                )}
              </button>

            </div>

          </div>
        </div>

        {/* Dynamic Search Slider */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              id="search_panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-nude-panel border-t border-nude-border overflow-hidden"
            >
              <div className="max-w-4xl mx-auto px-4 py-6 flex items-center gap-4">
                <Search className="h-5 w-5 text-nude-muted" />
                <input
                  type="text"
                  placeholder="جستجو در کالکشن‌های زارا الیت... (مثلاً: بارانی، پالتو، کت، عینک)"
                  className="w-full bg-transparent border-none text-nude-dark text-base focus:outline-none focus:ring-0 placeholder-nude-muted/60 text-right font-light"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsSearchOpen(false);
                    }
                  }}
                  autoFocus
                />
                <button
                  className="text-[12px] text-nude-accent hover:text-nude-hover hover:underline transition ml-4 whitespace-nowrap"
                  onClick={() => setSearchQuery('')}
                >
                  پاک کردن
                </button>
                <button
                  className="text-nude-muted hover:text-nude-dark"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isOpenMobileMenu && (
          <>
            <motion.div
              id="mobile_backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
              onClick={() => setIsOpenMobileMenu(false)}
            />
            <motion.div
              id="mobile_drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-nude-base border-l border-nude-border z-50 p-6 flex flex-col justify-between rtl font-sans"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="tracking-widest text-nude-dark">
                    <h3 className="text-2xl font-serif font-black">ZARA</h3>
                    <span className="text-[9px] font-sans font-medium text-nude-accent tracking-wider">ELITE</span>
                  </div>
                  <button
                    id="close_mobile_menu_btn"
                    className="text-nude-muted hover:text-nude-dark"
                    onClick={() => setIsOpenMobileMenu(false)}
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-6 text-lg font-light text-nude-muted">
                  {menuPages.map((item) => (
                    <button
                      key={item.value}
                      onClick={() => {
                        onPageChange(item.value);
                        setIsOpenMobileMenu(false);
                      }}
                      className={`text-right py-2 border-b border-nude-border hover:text-nude-accent transition cursor-pointer ${
                        activePage === item.value ? 'text-nude-accent font-bold' : ''
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-nude-border text-xs text-nude-muted space-y-4">
                <div className="flex items-center justify-between text-nude-muted">
                  <span>وضعیت فروشگاه:</span>
                  <span className="flex items-center gap-1.5 text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    شعبه پاسداران و آنلاین فعال
                  </span>
                </div>
                <p className="text-center">پشتیبانی سراسر کشور: ۰۲۱-۹۱۰۰۲۴۲۴</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
