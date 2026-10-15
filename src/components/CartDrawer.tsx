import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, CreditCard, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { CartItem, ColorOption } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (itemIndex: number, newQty: number) => void;
  onRemoveItem: (itemIndex: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout form details
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'express' | 'vip'>('express');
  const [trackingNumber, setTrackingNumber] = useState('');

  // Calculations
  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.product.discountPrice || item.product.price;
    return sum + (itemPrice * item.quantity);
  }, 0);

  const shippingCost = subtotal > 1500000 ? 0 : (shippingMethod === 'vip' ? 120000 : 45000);
  const totalCost = subtotal + shippingCost;

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phoneNumber || !deliveryAddress) {
      alert('لطفاً اطلاعات ستاره‌دار گیرنده را به درستی پر نمایید.');
      return;
    }
    
    // Create random tracking code like ZR-2026-XXXX
    const randomCode = 'ZR-' + Math.floor(100000 + Math.random() * 900000);
    setTrackingNumber(randomCode);
    setStep('success');
  };

  const resetAllStates = () => {
    onClearCart();
    setStep('cart');
    setCustomerName('');
    setPhoneNumber('');
    setDeliveryAddress('');
    setPostalCode('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="cart_drawer_root" className="fixed inset-0 z-50 overflow-hidden font-sans rtl text-right">
        
        {/* Backdrop cover */}
        <motion.div
          id="cart_backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#231911]/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Drawer Window Wrapper */}
        <div className="fixed inset-y-0 right-0 max-w-full flex">
          <motion.div
            id="cart_drawer_sheet"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="w-screen max-w-md bg-nude-card border-l border-nude-border flex flex-col justify-between"
          >
            
            {/* DRAWER TOP BAR */}
            <div className="p-6 border-b border-nude-border flex items-center justify-between bg-nude-panel/50">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-nude-accent" />
                <h3 className="text-lg font-bold text-nude-dark font-sans">
                  {step === 'cart' && 'سبد خرید زارا الیت'}
                  {step === 'checkout' && 'ثبت مشخصات ارسال'}
                  {step === 'success' && 'تایید سفارش و فاکتور'}
                </h3>
                {cart.length > 0 && step === 'cart' && (
                  <span className="bg-white text-nude-muted text-xs px-2.5 py-0.5 rounded-full font-mono border border-nude-border/80">
                    {cart.length} کالا
                  </span>
                )}
              </div>
              
              <button
                id="close_cart_btn"
                onClick={onClose}
                className="text-nude-muted hover:text-nude-dark focus:outline-none transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* MAIN DRAWER CONTENT */}
            <div className="flex-grow overflow-y-auto p-6 scrollbar-thin" data-lenis-prevent>
              
              {/* STEP 1: SHOPPING CART LIST */}
              {step === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                      <div className="bg-nude-panel p-6 rounded-full border border-nude-border text-nude-muted">
                        <ShoppingBag className="h-10 w-10 text-nude-muted" />
                      </div>
                      <p className="text-nude-muted text-sm font-light">سبد خرید زارا الیت شما در حال حاضر خالی است.</p>
                      <button
                        onClick={onClose}
                        className="text-xs bg-nude-accent hover:bg-nude-hover text-white font-bold px-6 py-3 rounded-sm transition max-w-xs cursor-pointer"
                      >
                        بازگشت به گالری فروشگاه
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item, index) => {
                        const activePrice = item.product.discountPrice || item.product.price;
                        return (
                          <div
                            key={`${item.product.id}-${index}`}
                            className="flex gap-4 p-3 bg-nude-panel border border-nude-border/80 rounded-sm relative group"
                          >
                            {/* Product mini avatar */}
                            <div className="h-20 w-20 bg-white rounded-sm overflow-hidden flex-shrink-0 border border-nude-border/60">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="h-full w-full object-cover"
                              />
                            </div>

                            {/* Detail text metadata */}
                            <div className="flex-grow space-y-1">
                              <h4 className="text-xs sm:text-sm font-bold text-nude-dark line-clamp-1">{item.product.name}</h4>
                              <div className="flex flex-wrap gap-2 text-[10px] text-nude-muted">
                                <span className="bg-nude-base border border-nude-border/40 px-1.5 py-0.5 rounded-sm">سایز: {item.selectedSize}</span>
                                <span className="bg-nude-base border border-nude-border/40 px-1.5 py-0.5 rounded-sm inline-flex items-center gap-1">
                                  رنگ: {item.selectedColor.name}
                                  <span className="h-2 w-2 rounded-full border border-nude-border block" style={{ backgroundColor: item.selectedColor.value }} />
                                </span>
                              </div>

                              {/* Price and count triggers */}
                              <div className="flex items-center justify-between pt-2">
                                <p className="text-rose-700 text-xs sm:text-sm font-semibold font-price">
                                  {formatPrice(activePrice * item.quantity)}{' '}
                                  <span className="text-[9px] font-light font-sans tracking-normal">تومان</span>
                                </p>
                                
                                <div className="flex items-center border border-nude-border rounded bg-nude-base shadow-sm">
                                  <button
                                    onClick={() => item.quantity > 1 && onUpdateQty(index, item.quantity - 1)}
                                    className="px-2 py-0.5 text-xs text-nude-muted hover:text-nude-dark cursor-pointer font-bold"
                                  >
                                    -
                                  </button>
                                  <span className="px-2 text-xs text-nude-dark font-mono font-bold">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQty(index, item.quantity + 1)}
                                    className="px-2 py-0.5 text-xs text-nude-muted hover:text-nude-dark cursor-pointer font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Delete option */}
                            <button
                              onClick={() => onRemoveItem(index)}
                              className="absolute top-2 left-2 text-nude-muted/50 hover:text-rose-500 p-1 cursor-pointer transition opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: CHECKOUT INFO */}
              {step === 'checkout' && (
                <form onSubmit={handleCreateOrder} className="space-y-5">
                  <span className="text-[10px] text-nude-muted font-bold block uppercase border-b border-nude-border pb-2">اطلاعات فاکتور مودی و آدرس ارسال</span>

                  {/* Customer Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-nude-dark font-bold">نام و نام خانوادگی تحویل‌گیرنده *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: علیرضا حسینی"
                      className="w-full bg-white border border-nude-border rounded-sm p-3 text-sm focus:outline-none focus:border-nude-accent focus:ring-1 focus:ring-nude-accent/20 text-nude-dark transition"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>

                  {/* Phone number */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-nude-dark font-bold">شماره همراه تماس *</label>
                    <input
                      type="tel"
                      required
                      placeholder="مثال: 09123456789"
                      className="w-full bg-white border border-nude-border rounded-sm p-3 text-sm focus:outline-none focus:border-nude-accent focus:ring-1 focus:ring-nude-accent/20 text-nude-dark text-left font-mono transition"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-nude-dark font-bold">نشانی دقیق پستی تحویل *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="کیلیومتر، خیابان اصلی، کوچه، پلاک، واحد"
                      className="w-full bg-white border border-nude-border rounded-sm p-3 text-sm focus:outline-none focus:border-nude-accent focus:ring-1 focus:ring-nude-accent/20 text-nude-dark font-sans text-right transition"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>

                  {/* Postal code */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-nude-dark font-bold">کد پستی ده رقمی (اختیاری)</label>
                    <input
                      type="text"
                      placeholder="۱۲۳۴۵۶۷۸۹۰"
                      maxLength={10}
                      className="w-full bg-white border border-nude-border rounded-sm p-3 text-sm focus:outline-none focus:border-nude-accent focus:ring-1 focus:ring-nude-accent/20 text-nude-dark text-left font-mono transition"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                    />
                  </div>

                  {/* Shipping Type */}
                  <div className="space-y-2">
                    <label className="text-xs text-nude-dark font-bold block">انتخاب شیوه ارسال مرسوله</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setShippingMethod('express')}
                        className={`p-3 text-xs border rounded-sm transition text-right cursor-pointer ${
                          shippingMethod === 'express' 
                            ? 'bg-nude-accent-light border-nude-accent text-nude-dark font-semibold' 
                            : 'bg-nude-panel border-nude-border text-nude-muted hover:bg-white hover:text-nude-dark'
                        }`}
                      >
                        <p className="font-bold">ارسال سریع تیپاکس</p>
                        <p className="text-[10px] text-nude-muted mt-1 font-light">۳ الی ۴ روز کاری (افزوده ۴۵ هزار ت.)</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShippingMethod('vip')}
                        className={`p-3 text-xs border rounded-sm transition text-right cursor-pointer ${
                          shippingMethod === 'vip' 
                            ? 'bg-nude-accent-light border-nude-accent text-nude-dark font-semibold' 
                            : 'bg-nude-panel border-nude-border text-nude-muted hover:bg-white hover:text-nude-dark'
                        }`}
                      >
                        <p className="font-bold">ارسال جت VIP هوایی</p>
                        <p className="text-[10px] text-nude-muted mt-1 font-light">تضمین ۱ روزه گلدن (افزوده ۱۲۰ هزار ت.)</p>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-nude-accent hover:bg-nude-hover text-white text-sm font-bold tracking-wide rounded-sm mt-4 shadow-md shadow-nude-accent/15 hover:shadow-lg cursor-pointer transition duration-300"
                  >
                    صدور نهایی پیش‌فاکتور خرید زارا الیت
                  </button>
                </form>
              )}

              {/* STEP 3: SUCCESS BILL */}
              {step === 'success' && (
                <div className="space-y-6 text-center py-6">
                  <div className="inline-flex p-4.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full shadow-sm">
                    <ShieldCheck className="h-10 w-10 animate-pulse" />
                  </div>

                  <div>
                    <h4 className="text-lg font-black text-emerald-700 font-sans">خرید مقتدرانه تایید گردید!</h4>
                    <p className="text-xs text-nude-muted mt-2">سفارش شما در فرآیند بسته‌بندی نفیس و ارزیابی نهایی قرار گرفت.</p>
                  </div>

                  {/* Fact file card */}
                  <div className="bg-[#FAF6F0] border border-nude-border p-5 text-right space-y-3 font-sans rounded-sm shadow-sm">
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-nude-border/60 font-mono">
                      <span className="text-nude-muted">کدرهگیری مرسوله:</span>
                      <span className="text-nude-accent font-black">{trackingNumber}</span>
                    </div>

                    <div className="space-y-1.5 text-xs text-nude-dark">
                      <p><strong>نام تحویل‌گیرنده:</strong> {customerName}</p>
                      <p><strong>تلفن هماهنگی:</strong> {phoneNumber}</p>
                      <p className="line-clamp-2"><strong>سفارش به مقصد:</strong> {deliveryAddress}</p>
                      <p><strong>آیتم‌های تایید شده:</strong> {cart.length} محصول فصلی</p>
                    </div>

                    <div className="pt-2 border-t border-nude-border/60 flex justify-between items-center text-sm font-bold text-nude-dark">
                      <span>کل فاکتور پرداخت شده:</span>
                      <span className="text-rose-700 font-black font-price">
                        {formatPrice(totalCost)}{' '}
                        <span className="font-sans tracking-normal text-xs font-bold">تومان</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-nude-accent-light rounded-sm border border-nude-border flex items-center gap-2.5 text-[10px] text-nude-dark/90 text-right">
                    <Sparkles className="h-4 w-4 text-nude-accent flex-shrink-0" />
                    <span>آدرس فروشگاه حضوری: تهران، پاسداران، نبش گلستان چهارم، مرکز خرید الیت زارا. حضوری خوش آمدید!</span>
                  </div>

                  <button
                    onClick={resetAllStates}
                    className="w-full py-4 bg-nude-accent hover:bg-nude-hover text-white text-xs font-bold rounded-sm uppercase tracking-wide cursor-pointer shadow-md shadow-nude-accent/10 transition"
                  >
                    تکمیل و بازگشت به صفحه اصلی سایت
                  </button>
                </div>
              )}

            </div>

            {/* BILL TOTALS FOOTER (Only displayed if item exists and on step 1 or 2) */}
            {cart.length > 0 && step !== 'success' && (
              <div className="p-6 border-t border-nude-border bg-nude-panel/40 space-y-4">
                
                <div className="space-y-1.5 text-xs text-nude-muted font-sans animate-fadeIn">
                  <div className="flex justify-between">
                    <span>جمع اقلام سبد خرید:</span>
                    <span className="text-nude-dark font-price">
                      {formatPrice(subtotal)}{' '}
                      <span className="font-sans tracking-normal">تومان</span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>هزینه بسته‌بندی نفیس و ارسال مودی:</span>
                    <span className="text-nude-dark">
                      {shippingCost === 0 ? (
                        <span className="text-emerald-700 font-bold">رایگان (ویژه زارا)</span>
                      ) : (
                        <span className="font-price">
                          {formatPrice(shippingCost)}{' '}
                          <span className="font-sans tracking-normal">تومان</span>
                        </span>
                      )}
                    </span>
                  </div>
                  {subtotal < 1500000 && (
                    <p className="text-[10px] text-nude-accent text-center mt-1 font-medium">
                      با افزایش{' '}
                      <span className="font-price font-bold">{formatPrice(1500000 - subtotal)}</span>
                      {' '}تومان دیگر به سبد، ارسال شما رایگان خواهد شد!
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-nude-border/60 text-base font-black text-nude-dark">
                  <span>کل هزینه برآورد نهایی:</span>
                  <span className="text-rose-700 text-lg font-black font-price">
                    {formatPrice(totalCost)}{' '}
                    <span className="font-sans tracking-normal text-xs font-bold">تومان</span>
                  </span>
                </div>

                {step === 'cart' && (
                  <button
                    id="cart_checkout_next_btn"
                    onClick={() => setStep('checkout')}
                    className="w-full py-4 bg-nude-accent hover:bg-nude-hover text-white text-xs font-black tracking-widest text-center rounded-sm transition cursor-pointer flex items-center justify-center gap-2 hover:shadow-lg shadow-md shadow-nude-accent/10"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>ادامه جهت تکمیل مشخصات ارسال سفارش</span>
                  </button>
                )}

              </div>
            )}

          </motion.div>
        </div>

      </div>
    </AnimatePresence>
  );
}
