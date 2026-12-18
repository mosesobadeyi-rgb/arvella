import { useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useCardFloatIn } from '../hooks/useCardFloatIn';
import { useMouseLight } from '../hooks/useMouseLight';
import ScrollReveal from './ScrollReveal';

export default function ProductsSection({ onRequestQuote, onSelectProduct }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useCardFloatIn('.product-card');
  const handleCardMouseMove = useMouseLight();

  return (
    <section id="products" className="bg-[#FAF7F2] py-20 sm:py-24">
      <div className="w-full px-[20px] sm:px-[50px]">
        {/* Row 1: Eyebrow in Col 1, Large Headline spanning Col 2-3 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] mb-12 lg:mb-16 items-start">
          <div className="lg:col-span-1 pt-1">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
              <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
              <span>Agricultural Products</span>
            </p>
          </div>

          <div className="lg:col-span-2">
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
              containerClassName="max-w-3xl"
              textClassName="font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#1F2421] sm:text-5xl lg:text-[62px]"
            >
              Fresh food supplies for homes, retailers, and bulk buyers.
            </ScrollReveal>
          </div>
        </div>

        {/* Row 2 & 3: Asymmetric 3-Column Bento Grid (Col 1 Row 2 = Intro + Bulk CTA; 5 Product Cards fill the remaining 5 slots) */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {/* Slot 1 (Col 1, Row 2): Intro Copy & Bulk Quote CTA */}
          <div className="flex flex-col justify-start py-2 pr-4">
            <div className="space-y-4 max-w-xs">
              <ScrollReveal
                as="p"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={1.0}
                baseOpacity={0.15}
                baseRotation={0}
                enableBlur={true}
                blurStrength={3}
                wordAnimationEnd="bottom 55%"
                textClassName="text-sm font-medium text-[#1F2421]"
              >
                Looking for reliable food supply?
              </ScrollReveal>
              <ScrollReveal
                as="p"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.03}
                smoothing={1.0}
                baseOpacity={0.15}
                baseRotation={0}
                enableBlur={true}
                blurStrength={3}
                wordAnimationEnd="bottom 50%"
                textClassName="text-sm leading-relaxed text-[#55605A]"
              >
                Explore our agricultural food products available for households, food retailers, restaurants, and bulk buyers. Request a quotation tailored to your order volume.
              </ScrollReveal>
              <ScrollReveal
                as="p"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={1.0}
                baseOpacity={0.15}
                baseRotation={0}
                enableBlur={true}
                blurStrength={3}
                wordAnimationEnd="bottom 55%"
                textClassName="text-sm font-semibold text-[#1F2421]"
              >
                Quality food products, supplied with care.
              </ScrollReveal>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onRequestQuote('Bulk Agricultural Supply')}
                className="btn-liquid-outline inline-flex items-center justify-center border border-[#1F2421]/25 bg-transparent px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#1F2421] cursor-pointer"
              >
                Request Bulk Quotation
              </button>
            </div>
          </div>

          {/* Slots 2-6: The 5 Agricultural Product Cards */}
          {PRODUCTS.map((product, idx) => {
            const isActive = activeIndex === idx;

            return (
              <article
                key={product.id}
                onMouseEnter={(e) => {
                  setActiveIndex(idx);
                  handleCardMouseMove(e);
                }}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => {
                  if (onSelectProduct) onSelectProduct(product.id);
                  else setActiveIndex(idx);
                }}
                tabIndex={0}
                aria-pressed={isActive}
                className="product-card group relative flex flex-col border border-[#1F2421]/10 cursor-pointer outline-none transition-colors duration-300"
              >
                <div
                  className={`relative flex-1 flex flex-col justify-between overflow-hidden bg-white transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'text-white' : 'text-[#1F2421] hover:bg-[#F2ECE1]/35'
                  }`}
                >
                  {/* Smoothly sliding organic green layer from left */}
                  <div
                    aria-hidden="true"
                    className={`card-liquid-fill ${isActive ? 'is-active' : ''}`}
                    style={{
                      background:
                        'radial-gradient(circle at var(--lx, 75%) var(--ly, 25%), #98B86A 0%, #4E6733 46%, #25381A 100%)',
                    }}
                  />
                  <div
                    className={`relative z-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive ? '-translate-y-[2px]' : 'translate-y-0'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2ECE1]">
                      <img
                        src={product.image}
                        alt={product.alt}
                        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'scale-[1.04]' : 'scale-100 group-hover:scale-[1.03]'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    <div className="px-6 pt-6">
                      <div
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/85' : 'text-[#1B3B2B]'
                        }`}
                      >
                        <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{product.availability}</span>
                      </div>

                      <h3
                        className={`mt-3 font-display text-2xl font-medium leading-snug tracking-tight transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white' : 'text-[#1F2421]'
                        }`}
                      >
                        {product.name}
                      </h3>

                      <p
                        className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/90' : 'text-[#55605A]'
                        }`}
                      >
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 p-6 pt-6">
                    <div
                      className={`pt-4 border-t transition-colors duration-300 flex items-center gap-2 ${
                        isActive ? 'border-white/20' : 'border-[#1F2421]/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectProduct) onSelectProduct(product.id);
                        }}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 border px-3 py-3 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                          isActive
                            ? 'border-white/35 text-white hover:bg-white/10'
                            : 'border-[#1F2421]/20 text-[#1F2421] hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <span>Details</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestQuote(product.name);
                        }}
                        className={`inline-flex flex-[1.5] items-center justify-center gap-2 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider cursor-pointer ${
                          isActive
                            ? 'btn-liquid-light bg-[#FAF7F2] text-[#1F2421]'
                            : 'btn-liquid-primary bg-[#1F2421] text-[#FAF7F2]'
                        }`}
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
