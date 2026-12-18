import { useState, useMemo } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import ScrollReveal from './ScrollReveal';

export default function TestimonialsSection({ onSelectProduct }) {
  const [selectedProductId, setSelectedProductId] = useState('all');

  const allTestimonials = useMemo(
    () =>
      PRODUCTS.flatMap((product) =>
        (product.testimonials || []).map((t) => ({
          ...t,
          productId: product.id,
          productName: product.name,
        }))
      ),
    []
  );

  const visibleTestimonials =
    selectedProductId === 'all'
      ? allTestimonials
      : allTestimonials.filter((t) => t.productId === selectedProductId);

  return (
    <section id="testimonials" className="bg-[#FAF7F2] py-20 sm:py-24 border-t border-[#1F2421]/10">
      <div className="w-full px-[20px] sm:px-[50px]">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
              <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
              <span>Customer Testimonials</span>
            </p>
            <ScrollReveal
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.07}
              smoothing={1.1}
              baseOpacity={0.12}
              baseRotation={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 50%"
              containerClassName="mt-3"
              textClassName="font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#1F2421] sm:text-5xl lg:text-[62px]"
            >
              Trusted Across Every Product We Supply
            </ScrollReveal>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#55605A]">
            Feedback from households, caterers, restaurants, and bulk buyers ordering our Palm Oil,
            Fresh Vegetables, Yellow Garri, White Garri, and Yams.
          </p>
        </div>

        {/* Product Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setSelectedProductId('all')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
              selectedProductId === 'all'
                ? 'border-[#1F2421] bg-[#1F2421] text-[#FAF7F2]'
                : 'border-[#1F2421]/15 bg-white text-[#1F2421] hover:bg-[#EDE7DC]'
            }`}
          >
            All Products ({allTestimonials.length})
          </button>
          {PRODUCTS.map((product) => {
            const active = selectedProductId === product.id;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedProductId(product.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#4E6733] bg-[#4E6733] text-white'
                    : 'border-[#1F2421]/15 bg-white text-[#1F2421] hover:bg-[#EDE7DC]'
                }`}
              >
                {product.name}
              </button>
            );
          })}
        </div>

        {/* Combined Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {visibleTestimonials.map((t) => (
            <article
              key={`${t.productId}-${t.author}`}
              className="bg-white border border-[#1F2421]/10 p-7 flex flex-col justify-between transition-colors hover:border-[#4E6733]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1 text-[#C26D2D]"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <span className="bg-[#EDE7DC] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1B3B2B]">
                    {t.tier}
                  </span>
                </div>

                <p className="mt-5 font-display text-xl leading-snug text-[#1F2421]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1F2421]/10 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#1F2421]">{t.author}</p>
                  <p className="text-xs text-[#55605A] mt-0.5">{t.role}</p>
                </div>

                {onSelectProduct && (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(t.productId)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#4E6733] hover:text-[#1F2421] transition-colors cursor-pointer shrink-0"
                  >
                    <span>{t.productName}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
