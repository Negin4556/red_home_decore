import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CategoryId } from '../types/store';
import { CATEGORIES } from '../data/products';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-white border-t border-neutral-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-neutral-200">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <span className="text-2xl font-black text-[#C8102E]">قرمز</span>
            <p className="mt-4 text-sm leading-[1.85] text-neutral-600 max-w-xs">
              فروشگاه اکسسوری و اشیای دکوراتیو منزل با تمرکز بر فرم مینیمال،
              متریال اصیل و ترکیب رنگی قرمز، مشکی و سفید.
            </p>
          </div>

          {/* Categories Quick Filter */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#0B0B0B] mb-4">
              دسته‌بندی مجموعه
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-[#C8102E] transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Info */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold text-[#0B0B0B] mb-4">
              شوروم تهران
            </h3>
            <address className="not-italic space-y-2 text-sm text-neutral-600 leading-relaxed">
              <p>خیابان فرشته، پلاک ۴۲، طبقه اول</p>
              <p>شنبه تا پنج‌شنبه · ۱۱ تا ۲۰</p>
              <p className="font-mono text-xs text-[#0B0B0B]" dir="ltr">
                021-22658410
              </p>
            </address>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#0B0B0B] mb-4">
              خبرنامه انتشار محدود
            </h3>
            <p className="text-xs leading-relaxed text-neutral-600 mb-4">
              پیش از عرضه عمومی، از ادیشن‌های جدید و کدهای تخفیف فصلی باخبر
              شوید.
            </p>
            {status === 'subscribed' ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B0B0B] py-2.5">
                <Check className="w-4 h-4 text-[#C8102E] shrink-0" />
                <span>ایمیل شما با موفقیت در خبرنامه قرمز ثبت شد.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="name@example.com"
                    aria-label="نشانی ایمیل برای عضویت در خبرنامه"
                    className="flex-1 min-w-0 h-11 px-3 text-xs text-left border border-neutral-300 bg-white text-[#0B0B0B] placeholder:text-neutral-400"
                  />
                  <button
                    type="submit"
                    className="px-4 h-11 bg-[#0B0B0B] hover:bg-[#C8102E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    عضویت
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs text-[#C8102E]">
                    لطفاً یک نشانی ایمیل معتبر وارد کنید.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© ۱۴۰۴ استودیو اشیای منزل قرمز. تمامی حقوق محفوظ است.</p>
          <p>کد تخفیف اولین خرید: GHERMEZ10</p>
        </div>
      </div>
    </footer>
  );
};
