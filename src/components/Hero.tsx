import React, { useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/products';

interface HeroProps {
  onExploreCollection: () => void;
  onExploreStory: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCollection,
  onExploreStory,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-neutral-200 bg-white"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Right Column (RTL Start): Editorial Statement & Single Dominant CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs font-medium text-neutral-500 mb-5">
                مجموعه پاییز و زمستان ۱۴۰۴ · طراحی و ساخت ایران
              </p>

              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.2] tracking-tight text-[#0B0B0B] max-w-xl">
                اشیای روزمره، با امضای{' '}
                <span className="text-[#C8102E]">قرمز</span>
              </h1>

              <p className="mt-6 text-base leading-[1.8] text-neutral-600 max-w-md">
                سرامیک‌های مجسمه‌وار، نورپردازی مونوکروم و آبجکت‌های سنگی که با
                تضاد حساب‌شده‌ی سفید، مشکی و یک نقطه قرمز، به فضای خانه هویت
                معماری می‌دهند.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[46px] text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A50D26] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>مشاهده مجموعه</span>
                  <ArrowDownLeft className="w-4 h-4" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onExploreStory}
                  className="py-2 text-sm font-semibold text-[#0B0B0B] border-b border-[#0B0B0B] hover:text-[#C8102E] hover:border-[#C8102E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  فلسفه طراحی ما
                </button>
              </div>
            </div>

            {/* Quiet unboxed value facts — zero pills */}
            <div className="mt-12 pt-6 border-t border-neutral-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-neutral-600">
              <span>ارسال رایگان بالای ۳ میلیون تومان</span>
              <span aria-hidden="true" className="text-neutral-300">
                /
              </span>
              <span>بسته‌بندی ضدضربه اختصاصی</span>
              <span aria-hidden="true" className="text-neutral-300">
                /
              </span>
              <span>ضمانت ۳۰ روزه تعویض</span>
            </div>
          </div>

          {/* Left Column (RTL End): Architectural Campaign Visual */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] lg:min-h-[500px] bg-[#EFEFED] overflow-hidden border border-neutral-200">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="چیدمان نشیمن مینیمال برند قرمز با گلدان سرامیکی قرمز، چراغ رومیزی مشکی مات و کنسول سنگ تراورتن سفید"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#111111] text-white p-10 text-center">
                  <div className="w-12 h-12 bg-[#C8102E] mb-4" />
                  <p className="text-lg font-bold">استودیو اشیای منزل قرمز</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
