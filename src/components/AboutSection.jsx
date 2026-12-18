import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const OVERVIEW_STATS = [
  {
    value: '5',
    label: 'Agricultural Products',
    description:
      'Palm oil, fresh vegetables, yellow garri, white garri, and yams supplied with care for everyday cooking and commercial needs.',
  },
  {
    value: '3',
    label: 'Event & Lifestyle Services',
    description:
      'End-to-end event planning, interior decoration, and catering services tailored for weddings, homes, and corporate gatherings.',
  },
  {
    value: '2',
    label: 'Flexible Order Tiers',
    description:
      'Serving individual households and market traders alongside restaurants, caterers, and wholesale bulk buyers.',
  },
  {
    value: '1-on-1',
    label: 'Direct Quote Support',
    description:
      'Fast, personalized quotations and service bookings via WhatsApp, phone, or our direct enquiry form.',
  },
];

export default function AboutSection({ onNavigateContact }) {
  const cardsGridRef = useRef(null);

  useEffect(() => {
    const grid = cardsGridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.about-stat-card'));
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
    <section id="about" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="w-full px-[20px] sm:px-[50px]">
        {/* Top Editorial Statement Headline */}
        <div className="max-w-6xl">
          <ScrollReveal
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.08}
            duration={0.8}
            smoothing={1.2}
            baseOpacity={0.12}
            baseRotation={0}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            wordAnimationEnd="bottom 45%"
            textClassName="font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#1F2421] sm:text-5xl lg:text-[62px]"
          >
            Built to supply quality agricultural food products and deliver memorable event experiences, bringing reliability and care to every home and occasion.
          </ScrollReveal>
        </div>

        {/* Middle Offset Supporting Copy & Conversion CTA */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-8 lg:col-span-5 space-y-5">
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
              textClassName="text-sm sm:text-[15px] leading-relaxed text-[#55605A]"
            >
              Whether you are stocking your kitchen, sourcing bulk produce for a food business, or planning a celebration, our team makes ordering and booking simple and dependable.
            </ScrollReveal>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="btn-liquid-primary inline-flex items-center justify-center gap-2 bg-[#1F2421] px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2]"
              >
                <span>See What We Offer</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Metric / Offering Cards (seamless, no gap) */}
        <div
          ref={cardsGridRef}
          className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1F2421]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#1F2421]/10 bg-white overflow-hidden"
        >
          {OVERVIEW_STATS.map((stat) => (
            <div
              key={stat.label}
              className="about-stat-card flex flex-col justify-between p-7 sm:p-8"
            >
              <div>
                <p className="font-display text-4xl sm:text-[2.75rem] font-normal tracking-tight text-[#1F2421]">
                  {stat.value}
                </p>
                <h3 className="mt-4 font-display text-xl sm:text-[22px] font-medium leading-snug tracking-tight text-[#1F2421]">
                  {stat.label}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#55605A]">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lower Dark Editorial Band */}
        <div className="mt-12 sm:mt-16 bg-[#1F2421] text-[#FAF7F2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-7 py-10 sm:px-12 sm:py-12">
            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white">
                Reliable supply, thoughtful events.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#FAF7F2]/75">
                Whether sourcing palm oil, fresh vegetables, garri, and yams or planning
                celebrations, catering, and interior spaces, we deliver with care.
              </p>
            </div>

            {/* Right: Dot-matrix panel + crisp light rectangular CTA */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <div
                className="relative flex w-full max-w-md items-center justify-center py-10 px-6"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(250, 247, 242, 0.22) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (onNavigateContact) {
                      e.preventDefault();
                      onNavigateContact();
                    }
                  }}
                  className="btn-liquid-light inline-flex items-center justify-center bg-[#FAF7F2] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#1F2421] shadow-sm"
                >
                  Request a Quotation
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Micro-Strip */}
          <div className="relative z-10 border-t border-white/10 px-7 py-4 sm:px-12 text-center">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#FAF7F2]/65">
              Serving households, food retailers, restaurants, wholesalers &amp; event
              clients
            </p>
          </div>

          {/* Offerings Footer Row inside Dark Band */}
          <div className="relative z-10 border-t border-white/10 px-7 py-5 sm:px-12">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 text-center font-display text-sm sm:text-base font-medium text-[#FAF7F2]/55">
              <span>Palm Oil</span>
              <span>Fresh Vegetables</span>
              <span>Yellow &amp; White Garri</span>
              <span>Quality Yams</span>
              <span className="col-span-2 sm:col-span-1">Events &amp; Catering</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
