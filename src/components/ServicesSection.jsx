import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { useCardFloatIn } from '../hooks/useCardFloatIn';
import { useMouseLight } from '../hooks/useMouseLight';
import ScrollReveal from './ScrollReveal';

export default function ServicesSection({ onRequestService }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useCardFloatIn('.service-card');
  const handleCardMouseMove = useMouseLight();

  return (
    <section id="services" className="bg-[#FAF7F2] py-20 sm:py-24">
      <div className="w-full px-[20px] sm:px-[50px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
              <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
              <span>Event &amp; Lifestyle Services</span>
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
              Thoughtful Planning, Decor &amp; Catering
            </ScrollReveal>
            <ScrollReveal
              as="p"
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.04}
              smoothing={1.1}
              baseOpacity={0.15}
              baseRotation={0}
              enableBlur={true}
              blurStrength={3}
              wordAnimationEnd="bottom 50%"
              containerClassName="mt-3"
              textClassName="text-base leading-relaxed text-[#55605A]"
            >
              From weddings and corporate gatherings to welcoming interior spaces, we coordinate every detail so your occasion runs smoothly.
            </ScrollReveal>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onRequestService('Event Consultation')}
              className="btn-liquid-primary inline-flex items-center justify-center bg-[#1F2421] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] cursor-pointer"
            >
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">
          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;

            return (
              <article
                key={service.id}
                onMouseEnter={(e) => {
                  setActiveIndex(idx);
                  handleCardMouseMove(e);
                }}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                aria-pressed={isActive}
                className="service-card group relative flex flex-col border border-[#1F2421]/10 cursor-pointer outline-none transition-colors duration-300"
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
                        src={service.image}
                        alt={service.alt}
                        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'scale-[1.04]' : 'scale-100 group-hover:scale-[1.03]'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    <div className="px-6 pt-6">
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/80' : 'text-[#C26D2D]'
                        }`}
                      >
                        {service.audience}
                      </p>

                      <h3
                        className={`mt-3 font-display text-2xl font-medium leading-snug tracking-tight transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white' : 'text-[#1F2421]'
                        }`}
                      >
                        {service.name}
                      </h3>

                      <p
                        className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/90' : 'text-[#55605A]'
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 p-6 pt-6">
                    <div
                      className={`pt-4 border-t transition-colors duration-300 ${
                        isActive ? 'border-white/20' : 'border-[#1F2421]/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestService(service.name);
                        }}
                        className={`inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider cursor-pointer ${
                          isActive
                            ? 'btn-liquid-light bg-[#FAF7F2] text-[#1F2421]'
                            : 'btn-liquid-primary bg-[#1F2421] text-[#FAF7F2]'
                        }`}
                      >
                        <span>Enquire About {service.name}</span>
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
