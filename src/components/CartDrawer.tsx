import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  CheckoutFormState,
  OrderReceipt,
  Product,
} from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  formatToman,
  toPersianDigits,
} from '../data/products';
import { ProductMedia } from './ProductMedia';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'receipt';

const INITIAL_FORM: CheckoutFormState = {
  fullName: '',
  phone: '',
  city: 'تهران',
  address: '',
  postalCode: '',
  paymentMethod: 'online',
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'receipt' && items.length > 0) {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const discount = appliedPromo === 'GHERMEZ10' ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesForFreeShipping =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || detailedItems.length === 0;
  const shipping = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_COST;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'GHERMEZ10') {
      setAppliedPromo('GHERMEZ10');
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError('کد تخفیف معتبر نیست. برای تخفیف ۱۰٪ کد GHERMEZ10 را وارد کنید.');
    }
  };

  const validateCheckout = (): boolean => {
    const errors: Partial<Record<keyof CheckoutFormState, string>> = {};
    if (form.fullName.trim().length < 3) {
      errors.fullName = 'لطفاً نام و نام خانوادگی را کامل وارد کنید.';
    }
    const digitsPhone = form.phone.replace(/[^\d]/g, '');
    if (!/^09\d{9}$/.test(digitsPhone)) {
      errors.phone = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.';
    }
    if (form.city.trim().length < 2) {
      errors.city = 'نام شهر را وارد کنید.';
    }
    if (form.address.trim().length < 10) {
      errors.address = 'نشانی کامل شامل خیابان، پلاک و واحد را بنویسید.';
    }
    const digitsPostal = form.postalCode.replace(/[^\d]/g, '');
    if (digitsPostal.length !== 10) {
      errors.postalCode = 'کد پستی باید دقیقاً ۱۰ رقم باشد.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCheckout()) return;

    const orderNum = `GH-1404-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      createdAt: new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date()),
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      paymentMethod: form.paymentMethod,
      items: detailedItems.map((i) => ({
        name: i.product.name,
        variantName: i.variantName,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
      subtotal,
      discount,
      shipping,
      total,
    };

    setReceipt(newReceipt);
    setStep('receipt');
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
    setForm(INITIAL_FORM);
    setFormErrors({});
  };

  const handleCloseDrawer = () => {
    if (step === 'receipt') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید و تکمیل سفارش"
      onClick={handleCloseDrawer}
    >
      {/* Slide-over Panel (anchored to left edge in RTL via justify-end) */}
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-r border-neutral-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="بازگشت به سبد خرید"
                className="w-9 h-9 -mr-2 flex items-center justify-center text-[#0B0B0B] hover:text-[#C8102E] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <h2 className="text-base font-bold text-[#0B0B0B]">
              {step === 'cart' &&
                `سبد خرید (${toPersianDigits(
                  detailedItems.reduce((s, i) => s + i.quantity, 0)
                )})`}
              {step === 'checkout' && 'اطلاعات ارسال و پرداخت'}
              {step === 'receipt' && 'رسید ثبت سفارش'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="بستن سبد خرید"
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#0B0B0B] hover:text-[#C8102E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: CART VIEW */}
        {step === 'cart' && (
          <>
            {detailedItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div className="w-14 h-14 border border-neutral-200 flex items-center justify-center mb-5 text-neutral-400">
                  <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <p className="text-base font-bold text-[#0B0B0B]">
                  سبد خرید شما هنوز خالی است
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-500 max-w-xs">
                  اشیای منتخب مجموعه قرمز را بررسی کنید و چیدمان مونوکروم خانه
                  خود را با یک امضای قرمز کامل کنید.
                </p>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="mt-6 px-6 py-3 min-h-[44px] bg-[#0B0B0B] hover:bg-[#C8102E] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  بازگشت به مجموعه
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="px-6 py-4 bg-[#F7F7F6] border-b border-neutral-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    {qualifiesForFreeShipping ? (
                      <span className="font-semibold text-[#0B0B0B]">
                        ارسال رایگان برای این سفارش فعال شد
                      </span>
                    ) : (
                      <span className="text-neutral-700">
                        <strong className="font-bold text-[#0B0B0B] tabular-nums">
                          {formatToman(remainingForFreeShipping)}
                        </strong>{' '}
                        تا ارسال رایگان
                      </span>
                    )}
                    <span className="text-neutral-500 tabular-nums">
                      {toPersianDigits(shippingProgress)}٪
                    </span>
                  </div>
                  <div className="w-full h-1 bg-neutral-200 overflow-hidden">
                    <div
                      className="h-full bg-[#C8102E] transition-all duration-300"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Itemized List */}
                <div className="flex-1 overflow-y-auto px-6 divide-y divide-neutral-200">
                  {detailedItems.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="py-5 flex gap-4"
                    >
                      <div className="w-20 h-20 shrink-0 bg-[#ECECEB] border border-neutral-200 overflow-hidden">
                        <ProductMedia
                          product={item.product}
                          variantId={item.variantId}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#0B0B0B] truncate">
                              {item.product.name}
                            </h3>
                            <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: item.variantHex }}
                              />
                              <span className="truncate">{item.variantName}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(item.productId, item.variantId)
                            }
                            aria-label={`حذف ${item.product.name}`}
                            className="p-1.5 text-neutral-400 hover:text-[#C8102E] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-neutral-200">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.variantId,
                                  -1
                                )
                              }
                              aria-label="کاهش تعداد"
                              className="w-8 h-8 flex items-center justify-center text-[#0B0B0B] hover:bg-neutral-100 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold tabular-nums">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.variantId,
                                  1
                                )
                              }
                              aria-label="افزایش تعداد"
                              className="w-8 h-8 flex items-center justify-center text-[#0B0B0B] hover:bg-neutral-100 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#0B0B0B] tabular-nums whitespace-nowrap">
                            {formatToman(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code & Summary Footer */}
                <div className="border-t border-neutral-200 p-6 bg-white space-y-4 shrink-0">
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="کد تخفیف (مثلاً GHERMEZ10)"
                      className="flex-1 min-w-0 h-10 px-3 text-xs border border-neutral-300 bg-white text-[#0B0B0B] placeholder:text-neutral-400"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 text-xs font-semibold border border-[#0B0B0B] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      اعمال
                    </button>
                  </form>

                  {promoError && (
                    <p className="text-xs text-[#C8102E]">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-xs text-[#0B0B0B]">
                      <span>کد تخفیف {appliedPromo} (۱۰٪) اعمال شد</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedPromo(null);
                          setPromoInput('');
                        }}
                        className="text-neutral-500 hover:text-[#C8102E] underline cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  )}

                  <div className="space-y-2 pt-2 border-t border-neutral-100 text-xs">
                    <div className="flex justify-between text-neutral-600">
                      <span>جمع کالاها</span>
                      <span className="tabular-nums">{formatToman(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-[#C8102E] font-medium">
                        <span>تخفیف</span>
                        <span className="tabular-nums">
                          {formatToman(discount)} -
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-600">
                      <span>هزینه ارسال</span>
                      <span className="tabular-nums">
                        {shipping === 0 ? 'رایگان' : formatToman(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-[#0B0B0B] pt-2 border-t border-neutral-200">
                      <span>مبلغ قابل پرداخت</span>
                      <span className="tabular-nums">{formatToman(total)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full min-h-[48px] px-6 bg-[#C8102E] hover:bg-[#A50D26] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    ادامه و تکمیل سفارش
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form
            onSubmit={handleSubmitOrder}
            noValidate
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-semibold text-[#0B0B0B] mb-1.5"
                >
                  نام و نام خانوادگی تحویل‌گیرنده
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fullName: e.target.value }))
                  }
                  placeholder="مثلاً نگین مرادی"
                  className="w-full h-11 px-3.5 text-sm border border-neutral-300 bg-white text-[#0B0B0B]"
                />
                {formErrors.fullName && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {formErrors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="co-phone"
                    className="block text-xs font-semibold text-[#0B0B0B] mb-1.5"
                  >
                    شماره موبایل
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="09123456789"
                    className="w-full h-11 px-3.5 text-sm text-left font-mono border border-neutral-300 bg-white text-[#0B0B0B]"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-xs text-[#C8102E]">
                      {formErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-city"
                    className="block text-xs font-semibold text-[#0B0B0B] mb-1.5"
                  >
                    شهر
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={form.city}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, city: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 text-sm border border-neutral-300 bg-white text-[#0B0B0B]"
                  />
                  {formErrors.city && (
                    <p className="mt-1 text-xs text-[#C8102E]">
                      {formErrors.city}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="block text-xs font-semibold text-[#0B0B0B] mb-1.5"
                >
                  نشانی کامل پستی
                </label>
                <textarea
                  id="co-address"
                  rows={3}
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="خیابان، کوچه، پلاک، طبقه و واحد"
                  className="w-full p-3.5 text-sm border border-neutral-300 bg-white text-[#0B0B0B] resize-none"
                />
                {formErrors.address && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {formErrors.address}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="co-postal"
                  className="block text-xs font-semibold text-[#0B0B0B] mb-1.5"
                >
                  کد پستی ۱۰ رقمی
                </label>
                <input
                  id="co-postal"
                  type="text"
                  dir="ltr"
                  maxLength={10}
                  value={form.postalCode}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, postalCode: e.target.value }))
                  }
                  placeholder="1967854321"
                  className="w-full h-11 px-3.5 text-sm text-left font-mono border border-neutral-300 bg-white text-[#0B0B0B]"
                />
                {formErrors.postalCode && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {formErrors.postalCode}
                  </p>
                )}
              </div>

              {/* Payment Method */}
              <fieldset className="pt-2">
                <legend className="text-xs font-semibold text-[#0B0B0B] mb-2.5">
                  شیوه پرداخت
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({ ...f, paymentMethod: 'online' }))
                    }
                    className={`px-3 py-3 text-xs font-semibold border text-center transition-colors cursor-pointer ${
                      form.paymentMethod === 'online'
                        ? 'border-[#0B0B0B] bg-[#0B0B0B] text-white'
                        : 'border-neutral-300 bg-white text-[#0B0B0B] hover:border-[#0B0B0B]'
                    }`}
                  >
                    پرداخت اینترنتی
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({ ...f, paymentMethod: 'cod' }))
                    }
                    className={`px-3 py-3 text-xs font-semibold border text-center transition-colors cursor-pointer ${
                      form.paymentMethod === 'cod'
                        ? 'border-[#0B0B0B] bg-[#0B0B0B] text-white'
                        : 'border-neutral-300 bg-white text-[#0B0B0B] hover:border-[#0B0B0B]'
                    }`}
                  >
                    پرداخت در محل (تهران)
                  </button>
                </div>
              </fieldset>
            </div>

            {/* Submit Bar */}
            <div className="p-6 border-t border-neutral-200 bg-white space-y-3 shrink-0">
              <div className="flex items-center justify-between text-sm font-black text-[#0B0B0B]">
                <span>مبلغ نهایی سفارش</span>
                <span className="tabular-nums">{formatToman(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[48px] px-6 bg-[#C8102E] hover:bg-[#A50D26] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                ثبت نهایی سفارش
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION RECEIPT */}
        {step === 'receipt' && receipt && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="pb-6 border-b border-neutral-200">
                <CheckCircle2
                  className="w-8 h-8 text-[#C8102E] mb-3"
                  strokeWidth={1.75}
                />
                <h3 className="text-lg font-extrabold text-[#0B0B0B]">
                  سفارش شما با موفقیت ثبت شد
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  در حال آماده‌سازی و بسته‌بندی اختصاصی در استودیو قرمز. جزئیات
                  ارسال به شماره{' '}
                  <span className="font-mono text-[#0B0B0B]" dir="ltr">
                    {receipt.phone}
                  </span>{' '}
                  پیامک خواهد شد.
                </p>
              </div>

              <dl className="divide-y divide-neutral-100 text-xs">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">شماره پیگیری</dt>
                  <dd className="font-mono font-semibold text-[#0B0B0B]" dir="ltr">
                    {receipt.orderNumber}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">زمان ثبت</dt>
                  <dd className="text-[#0B0B0B]">{receipt.createdAt}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">تحویل‌گیرنده</dt>
                  <dd className="text-[#0B0B0B] font-medium">
                    {receipt.customerName}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">شیوه پرداخت</dt>
                  <dd className="text-[#0B0B0B]">
                    {receipt.paymentMethod === 'online'
                      ? 'پرداخت اینترنتی'
                      : 'پرداخت در محل'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500 shrink-0">مقصد</dt>
                  <dd className="text-[#0B0B0B] text-left leading-relaxed">
                    {receipt.city}، {receipt.address}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-neutral-200">
                <h4 className="text-xs font-bold text-[#0B0B0B] mb-3">
                  اقلام سفارش
                </h4>
                <ul className="space-y-2.5 text-xs">
                  {receipt.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="font-medium text-[#0B0B0B]">{item.name}</p>
                        <p className="text-neutral-500">
                          {item.variantName} · {toPersianDigits(item.quantity)} عدد
                        </p>
                      </div>
                      <span className="font-semibold tabular-nums whitespace-nowrap">
                        {formatToman(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-neutral-200 flex justify-between text-sm font-black text-[#0B0B0B]">
                  <span>جمع کل</span>
                  <span className="tabular-nums">
                    {formatToman(receipt.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-200">
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full min-h-[48px] bg-[#0B0B0B] hover:bg-[#C8102E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
