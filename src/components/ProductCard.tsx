import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product, ProductVariant } from '../types/store';
import { formatToman } from '../data/products';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product, initialVariantId: string) => void;
  onQuickAdd: (product: Product, variant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0].id
  );

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  return (
    <article className="group flex flex-col bg-white transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
      {/* Uniform 4:3 Studio Frame */}
      <div className="relative aspect-[4/3] w-full bg-[#ECECEB] overflow-hidden border border-neutral-200/80">
        <button
          type="button"
          onClick={() => onSelectProduct(product, activeVariant.id)}
          className="block w-full h-full text-right cursor-pointer"
          aria-label={`مشاهده جزئیات ${product.name}`}
        >
          <ProductMedia
            product={product}
            variantId={activeVariant.id}
            imgClassName="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </button>

        {/* Wishlist affordance */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={
            isWishlisted
              ? `حذف ${product.name} از علاقه‌مندی‌ها`
              : `افزودن ${product.name} به علاقه‌مندی‌ها`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3 left-3 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-white border border-black/10 text-[#0B0B0B] transition-colors duration-150 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#C8102E] text-[#C8102E]' : 'text-[#0B0B0B]'
            }`}
            strokeWidth={1.75}
          />
        </button>

        {/* Subtle Quick-Add CTA on hover (always accessible on touch via focus/click) */}
        <div className="absolute inset-x-3 bottom-3 opacity-100 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:focus-within:opacity-100 sm:focus-within:translate-y-0 transition-all duration-150">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, activeVariant);
            }}
            className="w-full min-h-[40px] px-4 py-2 bg-[#0B0B0B]/95 hover:bg-[#C8102E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>افزودن سریع به سبد</span>
          </button>
        </div>
      </div>

      {/* Identical field order below media — zero pills */}
      <div className="pt-4 flex flex-col flex-1">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              product.availabilityLabel === 'تولید محدود'
                ? 'text-[#C8102E] font-medium'
                : 'text-neutral-500'
            }
          >
            {product.availabilityLabel}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="mt-1.5 text-base font-semibold text-[#0B0B0B] leading-snug">
          <button
            type="button"
            onClick={() => onSelectProduct(product, activeVariant.id)}
            className="text-right hover:text-[#C8102E] transition-colors duration-150 cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1 text-xs text-neutral-500 line-clamp-1">
          {product.subtitle}
        </p>

        {/* Bottom baseline: Price + Interactive Finish Swatches */}
        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
          <span className="text-[15px] font-bold text-[#0B0B0B] tabular-nums whitespace-nowrap">
            {formatToman(product.price)}
          </span>

          <div
            className="flex items-center gap-1.5"
            role="radiogroup"
            aria-label={`انتخاب رنگ برای ${product.name}`}
          >
            {product.variants.map((variant) => {
              const isSelected = variant.id === activeVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  title={variant.name}
                  aria-label={variant.name}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                    isSelected
                      ? 'ring-1 ring-offset-2 ring-[#0B0B0B]'
                      : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full block ${
                      variant.ringDark ? 'border border-neutral-300' : ''
                    }`}
                    style={{ backgroundColor: variant.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
};
