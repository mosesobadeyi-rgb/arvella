import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMouseLight } from '../hooks/useMouseLight';
import ScrollReveal from './ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const DIVISIONS = [
  {
    id: 'agricultural-products',
    eyebrow: 'Agricultural Products',
    title: 'Quality Food Products, Supplied With Care.',
    description:
      'We supply a selection of agricultural food products, from fresh vegetables and palm oil to garri and yams, serving individual and bulk customers.',
    ctaLabel: 'Explore Products',
    ctaHref: '#products',
    image: '/images/fresh-vegetables.jpg',
    alt: 'Freshly harvested farm vegetables in a woven basket',
  },
  {
    id: 'event-services',
    eyebrow: 'Event and Lifestyle Services',
    title: 'Creating Experiences Worth Remembering.',
    description:
      'From event planning and catering to beautiful interior decorations, we help bring your ideas and occasions to life.',
    ctaLabel: 'Explore Services',
    ctaHref: '#services',
    image: '/images/event-planning.jpg',
    alt: 'Elegantly coordinated event reception tables with linens and florals',
  },
  {
    id: 'catering-services',
    eyebrow: 'Catering Services',
    title: 'Refined Food & Catering for Every Gathering.',
    description:
      'We provide fresh, thoughtfully prepared food and full-service catering for celebrations, weddings, corporate events, and private group gatherings.',
    ctaLabel: 'Explore Catering',
    ctaHref: '#services',
    image: '/images/catering-services.jpg',
    alt: 'Refined catering buffet spread with serving platters and glassware',
  },
];

export default function BusinessCategories({ onNavigateContact }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useRef(null);
  const handleCardMouseMove = useMouseLight();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.division-card'));
    if (!cards.length) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        cards,
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.22,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-20">
      <div className="w-full px-[20px] sm:px-[50px]">
        <div className="mb-12 max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C26D2D]">
            <span className="inline-block h-2 w-2 bg-[#C26D2D]" />
            <span>Our Business Divisions</span>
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
            containerClassName="mt-2"
            textClassName="font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#1F2421] sm:text-5xl lg:text-[62px]"
          >
            Dedicated Divisions, One Reliable Partner
          </ScrollReveal>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">
          {DIVISIONS.map((division, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={division.id}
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
                role="button"
                aria-pressed={isActive}
                className="division-card group relative flex flex-col sm:min-h-[560px] border border-[#1F2421]/10 cursor-pointer outline-none transition-colors duration-300"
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
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2ECE1]">
                      <img
                        src={division.image}
                        alt={division.alt}
                        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'scale-[1.04]' : 'scale-100 group-hover:scale-[1.03]'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    <div className="px-7 pt-6 sm:px-8 sm:pt-7">
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/80' : 'text-[#1B3B2B]'
                        }`}
                      >
                        {division.eyebrow}
                      </p>

                      <h3
                        className={`mt-2 font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white' : 'text-[#1F2421]'
                        }`}
                      >
                        {division.title}
                      </h3>

                      <p
                        className={`mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-white/90' : 'text-[#55605A]'
                        }`}
                      >
                        {division.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 p-7 sm:p-8 pt-6">
                    <div
                      className={`pt-4 border-t transition-colors duration-300 ${
                        isActive ? 'border-white/20' : 'border-[#1F2421]/10'
                      }`}
                    >
                      <a
                        href={division.ctaHref}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (division.ctaHref === '#contact' && onNavigateContact) {
                            e.preventDefault();
                            onNavigateContact();
                          }
                        }}
                        className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-white hover:text-white/80'
                            : 'text-[#1B3B2B] hover:text-[#C26D2D]'
                        }`}
                      >
                        <span>{division.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
