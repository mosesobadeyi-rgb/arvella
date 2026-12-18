import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const HERO_PANELS = [
  {
    title: 'Agricultural Supply',
    subtitle: 'Palm Oil, Fresh Vegetables, Garri & Yams',
    image: '/images/fresh-vegetables.jpg',
    alt: 'Freshly harvested farm vegetables and produce in a woven basket',
  },
  {
    title: 'Event Planning & Decor',
    subtitle: 'Weddings, Corporate & Interior Styling',
    image: '/images/event-planning.jpg',
    alt: 'Elegantly coordinated event reception tables with linens and florals',
  },
  {
    title: 'Catering Services',
    subtitle: 'Curated Menus for Gatherings & Celebrations',
    image: '/images/catering-services.jpg',
    alt: 'Refined catering buffet spread with serving platters and glassware',
  },
];

// 2 clones on each side so left & right flanking images are always populated during transitions
// Real slides live at indices 2, 3, 4
const TRACK_SLIDES = [
  HERO_PANELS[1],
  HERO_PANELS[2],
  ...HERO_PANELS,
  HERO_PANELS[0],
  HERO_PANELS[1],
];

export default function Hero() {
  const [trackIndex, setTrackIndex] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const lockRef = useRef(false);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      if (lockRef.current) return;
      setIsTransitioning(true);
      setTrackIndex((prev) => prev + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleTransitionEnd = () => {
    lockRef.current = false;
    if (trackIndex >= 5) {
      setIsTransitioning(false);
      setTrackIndex(2);
    } else if (trackIndex <= 1) {
      setIsTransitioning(false);
      setTrackIndex(4);
    }
  };

  const goNext = () => {
    if (lockRef.current) return;
    lockRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => Math.min(prev + 1, TRACK_SLIDES.length - 2));
  };

  const goPrev = () => {
    if (lockRef.current) return;
    lockRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => Math.max(prev - 1, 1));
  };

  const goToRealSlide = (realIdx) => {
    setIsTransitioning(true);
    setTrackIndex(realIdx + 2);
  };

  const activeRealIndex =
    (trackIndex - 2 + HERO_PANELS.length) % HERO_PANELS.length;

  // Desktop: center slide is 64% wide -> (100% - 64%) / 2 = 18% left offset, step = 64% + 20px
  // Mobile: center slide is 76% wide -> (100% - 76%) / 2 = 12% left offset, step = 76% + 20px
  const trackTransform = isDesktop
    ? `translateX(calc(18% - ${trackIndex} * (64% + 20px)))`
    : `translateX(calc(12% - ${trackIndex} * (76% + 20px)))`;

  return (
    <section id="home" className="bg-[#FAF7F2] pt-20 pb-12 sm:pt-28 lg:pt-32 sm:pb-16 overflow-hidden">
      <div className="w-full px-[20px] sm:px-[50px]">
        {/* Upper Editorial Header + CTAs */}
        <div className="pb-10 lg:pb-14 text-left flex flex-col items-start">
          <div className="max-w-5xl space-y-6">
            <h1 className="font-display text-5xl font-normal leading-[1.04] tracking-tight text-[#1F2421] sm:text-6xl lg:text-[66px]">
              <ScrollReveal
                as="span"
                mode="enter"
                splitBy="words"
                effect="fade"
                stagger={0.08}
                duration={0.9}
                baseOpacity={0.1}
                baseRotation={0}
                enableBlur={true}
                blurStrength={4}
                containerClassName="block"
                textClassName="font-display text-5xl font-normal leading-[1.04] tracking-tight text-[#1F2421] sm:text-6xl lg:text-[66px]"
              >
                Quality Agricultural Products.
              </ScrollReveal>
              <ScrollReveal
                as="span"
                mode="enter"
                splitBy="words"
                effect="fade"
                stagger={0.08}
                duration={1.0}
                baseOpacity={0.1}
                baseRotation={0}
                enableBlur={true}
                blurStrength={4}
                containerClassName="block"
                textClassName="font-display text-5xl font-normal leading-[1.04] tracking-tight text-[#1F2421] sm:text-6xl lg:text-[66px]"
              >
                Exceptional Event Experiences.
              </ScrollReveal>
            </h1>

            <ScrollReveal
              as="p"
              mode="enter"
              splitBy="words"
              effect="fade"
              stagger={0.03}
              duration={0.85}
              baseOpacity={0.1}
              baseRotation={0}
              enableBlur={true}
              blurStrength={3}
              containerClassName="max-w-xl"
              textClassName="text-base leading-relaxed text-[#55605A] sm:text-[17px]"
            >
              From supplying quality food products to creating memorable events, we bring reliability, quality, and excellent service to everything we do.
            </ScrollReveal>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col items-start">
            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row justify-start gap-3">
              <a
                href="#products"
                className="btn-liquid-primary inline-flex items-center justify-center gap-2 bg-[#1F2421] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-3 w-3" />
              </a>
              <a
                href="#services"
                className="btn-liquid-outline inline-flex items-center justify-center gap-2 border border-[#1F2421]/25 bg-transparent px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#1F2421]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Sliding Track with Visible Left & Right Flanking Images */}
      <div
        className="relative w-full h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex h-full w-full gap-[20px] ${
            isTransitioning ? 'transition-transform duration-[900ms]' : ''
          }`}
          style={{
            transform: trackTransform,
            transitionTimingFunction: isTransitioning
              ? 'cubic-bezier(0.22, 1, 0.36, 1)'
              : undefined,
          }}
        >
          {TRACK_SLIDES.map((panel, idx) => {
            const isCenter = idx === trackIndex;
            const isLeftNeighbor = idx === trackIndex - 1;
            const isRightNeighbor = idx === trackIndex + 1;

            return (
              <div
                key={`${idx}-${panel.title}`}
                onClick={() => {
                  if (isLeftNeighbor) goPrev();
                  else if (isRightNeighbor) goNext();
                }}
                className={`relative h-full w-[76%] sm:w-[64%] shrink-0 overflow-hidden bg-[#1F2421] ${
                  isTransitioning ? 'transition-all duration-[900ms]' : ''
                } ${
                  isCenter
                    ? 'opacity-100'
                    : 'opacity-65 hover:opacity-90 cursor-pointer'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <img
                  src={panel.image}
                  alt={panel.alt}
                  className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
                    isCenter ? 'scale-100' : 'scale-[1.04]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F2421]/80 via-[#1F2421]/15 to-transparent"
                />
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 sm:p-10 text-[#FAF7F2] transition-all duration-700 ease-out ${
                    isCenter
                      ? 'translate-y-0 opacity-100 delay-150'
                      : 'translate-y-3 opacity-0'
                  }`}
                >
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#FAF7F2]/80">
                    {panel.subtitle}
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-normal tracking-tight text-white">
                    {panel.title}
                  </h2>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 right-[15%] sm:bottom-10 sm:right-[20%] flex items-center gap-2 z-10">
          {HERO_PANELS.map((panel, idx) => (
            <button
              key={panel.title}
              type="button"
              onClick={() => goToRealSlide(idx)}
              aria-label={`Show ${panel.title}`}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                activeRealIndex === idx
                  ? 'w-8 bg-[#FAF7F2]'
                  : 'w-3 bg-[#FAF7F2]/40 hover:bg-[#FAF7F2]/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
