import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Package,
  Truck,
  Sparkles,
  ShieldCheck,
  Star,
} from 'lucide-react';

export default function ProductDetailPage({
  product,
  allProducts,
  onBackToProducts,
  onSelectProduct,
  onRequestQuote,
  onNavigateContact,
}) {
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);

  useEffect(() => {
    setSelectedTierIdx(0);
  }, [product?.id]);

  if (!product) return null;

  const tiers = product.packagingTiers || [];
  const activeTier = tiers[selectedTierIdx] || tiers[0];
  const otherProducts = allProducts.filter((p) => p.id !== product.id);

  return (
    <section className="bg-[#FAF7F2] text-[#1F2421] pb-20 sm:pb-24">
      <div className="w-full px-[20px] sm:px-[50px] pt-8 sm:pt-12">
        {/* Top Back Navigation & Category Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-[#1F2421]/10">
          <button
            type="button"
            onClick={onBackToProducts}
            className="inline-flex items-center gap-2 bg-[#EDE7DC] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1F2421] transition-colors hover:bg-[#E2D9C8] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </button>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
            <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
            <span>{product.category}</span>
          </p>
        </div>

        {/* Product Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 sm:pt-14 items-start">
          {/* Left: Title, Editorial Copy, Interactive Tier Selector, CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#EDE7DC] px-3.5 py-1.5 text-xs font-medium text-[#1B3B2B]">
              <CheckCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{product.availability}</span>
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.04] tracking-tight text-[#1F2421]">
                {product.name}
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#1B3B2B]">
                {product.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#55605A] max-w-xl">
              {product.longDescription}
            </p>

            {/* Interactive Order Tier Selector */}
            {tiers.length > 0 && (
              <div className="pt-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#55605A] mb-3">
                  Select Order Tier
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {tiers.map((item, idx) => {
                    const selected = idx === selectedTierIdx;
                    return (
                      <button
                        key={item.tier}
                        type="button"
                        onClick={() => setSelectedTierIdx(idx)}
                        className={`text-left p-4 border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#4E6733] bg-[#4E6733]/10'
                            : 'border-[#1F2421]/12 bg-white hover:bg-[#F2ECE1]/60'
                        }`}
                      >
                        <p
                          className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                            selected ? 'text-[#4E6733]' : 'text-[#55605A]'
                          }`}
                        >
                          {item.tier}
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-[#1F2421]">
                          {item.size}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {activeTier && (
                  <p className="mt-2.5 text-xs text-[#55605A]">
                    <span className="font-semibold text-[#1F2421]">Recommended for:</span>{' '}
                    {activeTier.bestFor}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    activeTier ? `${product.name} (${activeTier.size})` : product.name
                  )
                }
                className="btn-liquid-primary inline-flex items-center justify-center gap-2 bg-[#1F2421] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] cursor-pointer"
              >
                <span>
                  Request Quote{activeTier ? ` — ${activeTier.tier}` : ''}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onNavigateContact}
                className="btn-liquid-outline inline-flex items-center justify-center border border-[#1F2421]/25 bg-transparent px-7 py-4 text-xs font-semibold uppercase tracking-wider text-[#1F2421] cursor-pointer"
              >
                <span>Direct Enquiry Form</span>
              </button>
            </div>
          </div>

          {/* Right: Large Framed Product Visual + Origin/Storage Strip */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#1F2421]/10 bg-[#F2ECE1]">
              <img
                src={product.image}
                alt={product.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#1F2421]/10 p-5">
                <div className="flex items-center gap-2 text-[#1B3B2B]">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Sourcing Standard
                  </p>
                </div>
                <p className="mt-2 text-sm font-medium text-[#1F2421]">
                  {product.originNote}
                </p>
              </div>

              <div className="bg-white border border-[#1F2421]/10 p-5">
                <div className="flex items-center gap-2 text-[#C26D2D]">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Storage &amp; Care
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#55605A]">
                  {product.storageTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications & Culinary Applications Grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          <div className="bg-white border border-[#1F2421]/10 p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#1B3B2B]">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                Quality &amp; Sourcing
              </p>
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium text-[#1F2421]">
              Product Standards
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#55605A]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#4E6733]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#1F2421]/10 p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#C26D2D]">
              <Package className="h-4 w-4 shrink-0" />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                Applications
              </p>
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium text-[#1F2421]">
              Culinary &amp; Commercial Uses
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#55605A]">
              {(product.culinaryUses || []).map((use) => (
                <li key={use} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C26D2D]" />
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#1F2421] text-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#8CA860]">
                <Truck className="h-4 w-4 shrink-0" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Supply &amp; Dispatch
                </p>
              </div>
              <h2 className="mt-4 font-display text-2xl font-medium text-white">
                Ideal For
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.idealFor.map((buyer) => (
                  <span
                    key={buyer}
                    className="border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/90"
                  >
                    {buyer}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/60">
                Fulfillment Window
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {product.supplyLeadTime}
              </p>
            </div>
          </div>
        </div>

        {/* Customer Testimonials */}
        {(product.testimonials || []).length > 0 && (
          <div className="mt-16 sm:mt-20 pt-12 border-t border-[#1F2421]/10">
            <div className="mb-8">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
                <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
                <span>Customer Feedback</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#1F2421]">
                Trusted by Households &amp; Commercial Buyers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              {product.testimonials.map((t) => (
                <article
                  key={t.author}
                  className="bg-white border border-[#1F2421]/10 p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1 text-[#C26D2D]" aria-label={`${t.rating} out of 5 stars`}>
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="bg-[#EDE7DC] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1B3B2B]">
                        {t.tier}
                      </span>
                    </div>

                    <p className="mt-5 font-display text-xl sm:text-2xl leading-snug text-[#1F2421]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1F2421]/10">
                    <p className="text-sm font-semibold text-[#1F2421]">{t.author}</p>
                    <p className="text-xs text-[#55605A] mt-0.5">{t.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Browse Other Products */}
        <div className="mt-20 sm:mt-24 pt-12 border-t border-[#1F2421]/10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
                <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
                <span>More Products</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#1F2421]">
                Explore Other Agricultural Supplies
              </h2>
            </div>

            <button
              type="button"
              onClick={onBackToProducts}
              className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B] hover:text-[#C26D2D] transition-colors cursor-pointer"
            >
              View All Products &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {otherProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item.id)}
                className="group text-left bg-white border border-[#1F2421]/10 overflow-hidden transition-colors hover:border-[#4E6733] cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2ECE1]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55605A]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-medium text-[#1F2421] group-hover:text-[#4E6733] transition-colors">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">
                  <span>View Product</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
