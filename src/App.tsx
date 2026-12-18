import { useMemo, useState } from 'react';
import { Check, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CartItem,
  CategoryId,
  Product,
  ProductVariant,
  SortOption,
} from './types/store';
import { CATEGORIES, PRODUCTS, toPersianDigits } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { BrandStory } from './components/BrandStory';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      productId: 'arch-vase-sorkh',
      variantId: 'crimson',
      variantName: 'قرمز لاکی',
      variantHex: '#A91928',
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductState, setSelectedProductState] = useState<{
    product: Product;
    initialVariantId?: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const handleAddToCart = (
    product: Product,
    variant: ProductVariant,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id && item.variantId === variant.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(10, updated[existingIndex].quantity + quantity),
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantName: variant.name,
          variantHex: variant.hex,
          quantity,
        },
      ];
    });
    showToast(`«${product.name}» به سبد خرید اضافه شد`);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handleFooterCategorySelect = (category: CategoryId) => {
    setActiveCategory(category);
    setWishlistOnly(false);
    scrollToSection('collection');
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (wishlistOnly && !wishlistIds.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.subtitle} ${product.categoryLabel} ${product.material}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy, wishlistOnly, wishlistIds]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0B0B]">
      {/* Strict 3-Zone Top Bar */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        {/* Section 1: Architectural Hero */}
        <Hero
          onExploreCollection={() => scrollToSection('collection')}
          onExploreStory={() => scrollToSection('story')}
        />

        {/* Section 2: Curated Collection & Interactive Catalog */}
        <section
          id="collection"
          className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24"
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-neutral-200">
            <div>
              <p className="text-xs font-medium text-[#C8102E] mb-2">
                کاتالوگ منتخب
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0B]">
                مجموعه اشیای منزل قرمز
              </h2>
            </div>
            <p className="text-sm text-neutral-500 tabular-nums">
              نمایش {toPersianDigits(filteredProducts.length)} از{' '}
              {toPersianDigits(PRODUCTS.length)} اثر
            </p>
          </div>

          {/* Interactive Filter Toolbar */}
          <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Segmented Tabs */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="فیلتر دسته‌بندی محصولات"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 min-h-[40px] text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B0B0B] text-white'
                        : 'bg-[#F5F5F4] text-neutral-700 hover:bg-neutral-200 hover:text-[#0B0B0B]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Search, Wishlist Toggle & Sort */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              {/* Search input */}
              <div className="relative flex-1 sm:w-60 sm:flex-none">
                <Search
                  className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در نام یا متریال..."
                  aria-label="جستجوی محصولات"
                  className="w-full h-10 pr-9 pl-8 text-xs border border-neutral-300 bg-white text-[#0B0B0B] placeholder:text-neutral-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="پاک کردن جستجو"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0B0B0B] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Wishlist filter button */}
              <button
                type="button"
                onClick={() => setWishlistOnly((prev) => !prev)}
                aria-pressed={wishlistOnly}
                className={`inline-flex items-center gap-2 px-3.5 h-10 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  wishlistOnly
                    ? 'border-[#C8102E] bg-[#C8102E] text-white'
                    : 'border-neutral-300 bg-white text-[#0B0B0B] hover:border-[#0B0B0B]'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    wishlistOnly ? 'fill-white text-white' : ''
                  }`}
                />
                <span>
                  علاقه‌مندی‌ها ({toPersianDigits(wishlistIds.length)})
                </span>
              </button>

              {/* Sort dropdown */}
              <div className="relative inline-flex items-center shrink-0">
                <SlidersHorizontal
                  className="w-3.5 h-3.5 text-neutral-500 absolute right-3 pointer-events-none"
                  strokeWidth={1.75}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="مرتب‌سازی محصولات"
                  className="h-10 pr-8 pl-4 text-xs font-medium border border-neutral-300 bg-white text-[#0B0B0B] cursor-pointer"
                >
                  <option value="featured">مرتب‌سازی: منتخب</option>
                  <option value="newest">جدیدترین</option>
                  <option value="price-asc">ارزان‌ترین</option>
                  <option value="price-desc">گران‌ترین</option>
                </select>
              </div>
            </div>
          </div>

          {/* Uniform 3-Column Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onSelectProduct={(prod, initialVariantId) =>
                    setSelectedProductState({ product: prod, initialVariantId })
                  }
                  onQuickAdd={(prod, variant) =>
                    handleAddToCart(prod, variant, 1)
                  }
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-neutral-200 bg-[#FAFAFA] mt-4 px-6">
              <p className="text-base font-bold text-[#0B0B0B]">
                محصولی با این فیلتر پیدا نشد
              </p>
              <p className="mt-2 text-xs text-neutral-500">
                {wishlistOnly
                  ? 'هنوز محصولی به فهرست علاقه‌مندی‌های خود اضافه نکرده‌اید.'
                  : 'عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                  setWishlistOnly(false);
                }}
                className="mt-5 px-5 py-2.5 min-h-[40px] bg-[#0B0B0B] hover:bg-[#C8102E] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          )}
        </section>

        {/* Section 3: Obsidian Brand Story & Reviews */}
        <BrandStory />
      </main>

      {/* Section 4: Minimal Architectural Footer */}
      <Footer onSelectCategory={handleFooterCategorySelect} />

      {/* Product Detail Modal (PDP) */}
      <ProductDetailModal
        product={selectedProductState?.product ?? null}
        initialVariantId={selectedProductState?.initialVariantId}
        isWishlisted={
          selectedProductState
            ? wishlistIds.includes(selectedProductState.product.id)
            : false
        }
        onClose={() => setSelectedProductState(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Subtle Add-to-Cart Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#0B0B0B] text-white px-4 py-3 text-xs font-medium shadow-xl border border-white/10 flex items-center gap-3"
        >
          <Check className="w-4 h-4 text-[#E5394F] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-[#E5394F] hover:text-white font-semibold underline underline-offset-4 mr-1 whitespace-nowrap cursor-pointer"
          >
            مشاهده سبد
          </button>
        </div>
      )}
    </div>
  );
}
