import React, { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { Product, ProductVariant } from '../types/store';
import { formatToman, toPersianDigits } from '../data/products';
import { ProductMedia } from './ProductMedia';

interface ProductDetailModalProps {
  product: Product | null;
  initialVariantId?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialVariantId,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(initialVariantId || product.variants[0].id);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product, initialVariantId]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, activeVariant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white border border-neutral-200 max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Close Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 h-14 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-neutral-600">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره محصول"
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#0B0B0B] hover:text-[#C8102E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Split: Sticky Gallery (RTL Right) + Contiguous Purchase Module (RTL Left) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Gallery Column */}
          <div className="lg:col-span-6 bg-[#ECECEB] lg:sticky lg:top-14 lg:self-start border-b lg:border-b-0 lg:border-l border-neutral-200">
            <div className="aspect-[4/3] lg:aspect-square w-full overflow-hidden">
              <ProductMedia product={product} variantId={activeVariant.id} />
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col">
            {/* Status & Category */}
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C8102E] font-medium">
                {product.availabilityLabel}
              </span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0B0B0B] leading-tight"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-sm text-neutral-600">{product.subtitle}</p>

            {/* Price */}
            <div className="mt-6 pb-6 border-b border-neutral-200 flex items-baseline justify-between">
              <span className="text-2xl font-black text-[#0B0B0B] tabular-nums">
                {formatToman(product.price)}
              </span>
              <span className="text-xs text-neutral-500">
                شامل مالیات و بسته‌بندی اختصاصی
              </span>
            </div>

            {/* Variant Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold text-[#0B0B0B]">انتخاب پرداخت و رنگ</span>
                <span className="text-neutral-600">{activeVariant.name}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 min-h-[42px] text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'border-[#0B0B0B] bg-[#0B0B0B] text-white'
                          : 'border-neutral-300 bg-white text-[#0B0B0B] hover:border-[#0B0B0B]'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                          variant.ringDark ? 'border border-neutral-400' : ''
                        }`}
                        style={{ backgroundColor: variant.hex }}
                      />
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Crimson CTA + Wishlist */}
            <div className="mt-7 flex flex-wrap sm:flex-nowrap items-stretch gap-3">
              {/* Stepper */}
              <div className="inline-flex items-center border border-neutral-300 bg-white h-12 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="w-11 h-full flex items-center justify-center text-[#0B0B0B] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums text-[#0B0B0B]">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="افزایش تعداد"
                  className="w-11 h-full flex items-center justify-center text-[#0B0B0B] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Dominant Buy CTA */}
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 min-h-[48px] px-6 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#0B0B0B]'
                    : 'bg-[#C8102E] hover:bg-[#A50D26]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>به سبد خرید اضافه شد</span>
                  </>
                ) : (
                  <span>
                    افزودن به سبد خرید · {formatToman(product.price * quantity)}
                  </span>
                )}
              </button>

              {/* Wishlist Toggle */}
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'
                }
                aria-pressed={isWishlisted}
                className="w-12 h-12 shrink-0 border border-neutral-300 hover:border-[#0B0B0B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#C8102E] text-[#C8102E]' : 'text-[#0B0B0B]'
                  }`}
                />
              </button>
            </div>

            {/* Shipping & Guarantee Trust Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#0B0B0B]" />
                ارسال ۴۸ ساعته در تهران و ۳ تا ۵ روزه به سراسر ایران
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0B0B0B]" />
                ضمانت سلامت فیزیکی کالا
              </span>
            </div>

            {/* Editorial Description */}
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <h3 className="text-xs font-bold text-[#0B0B0B] mb-2.5">
                درباره این شیء
              </h3>
              <p className="text-sm leading-[1.85] text-neutral-600">
                {product.description}
              </p>
            </div>

            {/* Technical Specifications — Hairline divided, zero nested cards */}
            <dl className="mt-6 pt-6 border-t border-neutral-200 divide-y divide-neutral-100 text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-500 shrink-0">ابعاد</dt>
                <dd className="text-[#0B0B0B] font-medium text-left">
                  {product.dimensions}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-500 shrink-0">متریال</dt>
                <dd className="text-[#0B0B0B] font-medium text-left">
                  {product.material}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-500 shrink-0">وزن خالص</dt>
                <dd className="text-[#0B0B0B] font-medium tabular-nums text-left">
                  {product.weight}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-500 shrink-0">نگهداری</dt>
                <dd className="text-neutral-700 leading-relaxed text-left">
                  {product.care}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};
