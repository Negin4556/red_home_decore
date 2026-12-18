import React from 'react';
import { TESTIMONIALS } from '../data/products';

const PILLARS = [
  {
    index: '۰۱.',
    title: 'فرم خالص و بدون اضافه',
    body: 'هر شیء در قرمز از یک هندسه ساده شروع می‌شود: قوس، استوانه، یا صفحه. هیچ تزئین اضافه‌ای وجود ندارد تا فرم اصلی در فضای خانه نفس بکشد.',
  },
  {
    index: '۰۲.',
    title: 'انضباط سه‌رنگ قرمز، مشکی و سفید',
    body: 'سفید برای سکوت فضا، مشکی برای عمق و خط معمارانه، و قرمز تنها در یک نقطه کانونی دقیق؛ تا نگاه بدون آشفتگی به مرکز چیدمان هدایت شود.',
  },
  {
    index: '۰۳.',
    title: 'متریال طبیعی و ماندگار',
    body: 'از سنگ تراورتن و مرمر یک‌تکه تا سرامیک پخت بالا و آلومینیوم رنگ‌پودری؛ اشیایی که با گذر زمان کهنه نمی‌شوند و وزن واقعی در دست دارند.',
  },
];

const METRICS = [
  { value: '۱۸ کارگاه', label: 'همکاری مستقیم با سازندگان و سرامیک‌کاران ایران' },
  { value: '۳۰ روز', label: 'ضمانت بی‌قیدوشرط تعویض و بازگشت کالا' },
  { value: '۴۸ ساعت', label: 'ارسال اختصاصی و بیمه سلامت فیزیکی در تهران' },
];

export const BrandStory: React.FC = () => {
  return (
    <section
      id="story"
      className="bg-[#0B0B0B] text-white border-t border-neutral-900"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/15">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#E5394F] tracking-wide mb-4">
              فلسفه استودیو قرمز
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.3] text-white">
              کمتر، اما دقیق‌تر؛ هر خانه به یک نقطه قرمز نیاز دارد.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <p className="text-base leading-[1.9] text-neutral-300 max-w-2xl">
              برند «قرمز» در سال ۱۴۰۱ در تهران با هدف بازطراحی اشیای روزمره منزل
              شکل گرفت. ما به جای تولید انبوه، مجموعه‌هایی محدود از سرامیک، سنگ،
              نور و بافت عرضه می‌کنیم که به‌راحتی با هم و با معماری معاصر خانه
              هماهنگ می‌شوند.
            </p>

            {/* Quantitative Proof Strip — adjacent to brand claim */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-6 border-t border-white/15">
              {METRICS.map((metric) => (
                <div key={metric.value}>
                  <p className="text-2xl font-black text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Design Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-16 border-b border-white/15">
          {PILLARS.map((pillar) => (
            <div key={pillar.index}>
              <span className="text-sm font-bold text-[#E5394F] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-neutral-400">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Attributable Customer Testimonials */}
        <div id="reviews" className="pt-16">
          <div className="flex items-baseline justify-between mb-10">
            <h3 className="text-xl font-bold text-white">تجربه خریداران و معماران</h3>
            <span className="text-xs text-neutral-400">
              نظرات ثبت‌شده پس از تحویل سفارش
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="pt-6 border-t border-white/15 flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-base leading-[1.9] text-neutral-200">
                  «{review.quote}»
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-white">{review.author}</span>
                    <span className="mx-2 text-neutral-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-neutral-400">{review.role}</span>
                  </div>
                  <span className="text-neutral-400">{review.productName}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
