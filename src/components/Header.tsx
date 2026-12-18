import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { toPersianDigits } from '../data/products';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'collection', label: 'مجموعه' },
  { id: 'story', label: 'فلسفه طراحی' },
  { id: 'reviews', label: 'تجربه خریداران' },
  { id: 'contact', label: 'تماس' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-2xl font-black tracking-tight text-[#C8102E] whitespace-nowrap shrink-0"
        >
          قرمز
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-700"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="relative py-1 text-neutral-700 hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1.5px] after:bg-[#C8102E] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Shopping Bag) + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#0B0B0B] hover:bg-[#C8102E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>سبد خرید</span>
            <span className="tabular-nums font-semibold text-white/90">
              ({toPersianDigits(cartCount)})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B0B0B] border border-neutral-200 hover:border-[#0B0B0B] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="w-full text-right px-3 py-3 text-sm font-medium text-[#0B0B0B] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
