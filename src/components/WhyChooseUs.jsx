import { useState } from 'react';
import { WHY_CHOOSE_US } from '../data/catalog';
import { useCardFloatIn } from '../hooks/useCardFloatIn';
import ScrollReveal from './ScrollReveal';

function DottedQualitySeal({ className = '' }) {
  // Dotted palm oil carafe + fresh leaf + harvest bowl for Quality Products
  return (
    <svg viewBox="16 10 124 72" preserveAspectRatio="xMinYMin meet" fill="none" className={className} aria-hidden="true">
      {[16, 40, 64, 88, 112].map((x) =>
        [14, 34, 54, 74].map((y) => (
          <circle
            key={`q-${x}-${y}`}
            cx={x}
            cy={y}
            r="0.75"
            fill="currentColor"
            fillOpacity="0.2"
          />
        ))
      )}
      {/* Palm oil bottle / carafe */}
      <path
        d="M36 22 H48 L51 34 L56 44 V74 H28 V44 L33 34 Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
        className="animate-dash-flow"
      />
      <line x1="34" y1="22" x2="50" y2="22" stroke="currentColor" strokeWidth="1.6" />
      {/* Fresh produce bowl */}
      <path
        d="M66 54 H114 C114 68 104 76 90 76 C76 76 66 68 66 54 Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {/* Leaf & produce spheres in bowl */}
      <path
        d="M84 54 C82 38 94 28 108 30 C106 44 96 54 84 54 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeDasharray="2 2.5"
      />
      <circle cx="76" cy="48" r="5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" className="animate-float-slow" />
      <circle cx="102" cy="46" r="2.2" fill="currentColor" className="animate-pulse-soft" />
    </svg>
  );
}

function DottedReliableShield({ className = '' }) {
  // Dotted on-time clock + continuous supply route to stocked stall/pantry
  return (
    <svg viewBox="16 10 124 72" preserveAspectRatio="xMinYMin meet" fill="none" className={className} aria-hidden="true">
      {[16, 36, 56, 76].map((y) => (
        <line
          key={`rs-${y}`}
          x1="14"
          y1={y}
          x2="126"
          y2={y}
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 4"
          strokeOpacity="0.22"
        />
      ))}
      {/* On-time clock */}
      <circle
        cx="38"
        cy="45"
        r="20"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 2.5"
        className="animate-dash-flow"
      />
      <polyline points="38,33 38,45 47,50" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Continuous supply route */}
      <line
        x1="58"
        y1="45"
        x2="86"
        y2="45"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2.5 2.5"
        className="animate-dash-flow"
      />
      <circle cx="72" cy="45" r="2.2" fill="currentColor" className="animate-pulse-soft" />
      {/* Stocked pantry / stall shelves */}
      <rect
        x="86"
        y="24"
        width="36"
        height="42"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line x1="86" y1="38" x2="122" y2="38" stroke="currentColor" strokeWidth="1.2" />
      <line x1="86" y1="52" x2="122" y2="52" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="96" cy="31" r="2.5" fill="currentColor" fillOpacity="0.6" />
      <circle cx="108" cy="31" r="2.5" fill="currentColor" fillOpacity="0.6" />
      <circle cx="96" cy="45" r="2.5" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

function DottedFlexibleTiers({ className = '' }) {
  // Small household order box <-> Bulk wholesale stacked sacks/crates
  return (
    <svg viewBox="16 10 124 72" preserveAspectRatio="xMinYMin meet" fill="none" className={className} aria-hidden="true">
      {[18, 42, 66, 90, 114].map((x) => (
        <line
          key={`fx-${x}`}
          x1={x}
          y1="14"
          x2={x}
          y2="78"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 3"
          strokeOpacity="0.22"
        />
      ))}
      {/* Individual / Household order box */}
      <rect
        x="20"
        y="48"
        width="26"
        height="26"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line x1="33" y1="48" x2="33" y2="58" stroke="currentColor" strokeWidth="1.4" />
      {/* Flexible connector arrow */}
      <line
        x1="50"
        y1="61"
        x2="72"
        y2="61"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
        className="animate-dash-flow"
      />
      <polyline points="67,56 72,61 67,66" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bulk wholesale stacked crates */}
      <rect
        x="78"
        y="46"
        width="42"
        height="28"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="86"
        y="20"
        width="26"
        height="26"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 2"
        className="animate-float-slow"
      />
      <circle cx="99" cy="33" r="2.2" fill="currentColor" className="animate-pulse-soft" />
    </svg>
  );
}

function DottedCustomerOrbit({ className = '' }) {
  // Dotted enquiry-to-fulfilment conversation bubbles for Customer Focus
  return (
    <svg viewBox="16 10 124 72" preserveAspectRatio="xMinYMin meet" fill="none" className={className} aria-hidden="true">
      {[16, 40, 64, 88, 112].map((x) =>
        [16, 36, 56, 76].map((y) => (
          <circle
            key={`co-${x}-${y}`}
            cx={x}
            cy={y}
            r="0.75"
            fill="currentColor"
            fillOpacity="0.2"
          />
        ))
      )}
      {/* Primary enquiry speech bubble */}
      <path
        d="M24 22 H84 V56 H44 L30 68 V56 H24 Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 2.5"
        className="animate-dash-flow"
      />
      {/* Dotted message lines inside bubble */}
      <line x1="36" y1="35" x2="70" y2="35" stroke="currentColor" strokeWidth="1.4" />
      <line x1="36" y1="45" x2="60" y2="45" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2.5" />
      {/* Secondary response bubble */}
      <path
        d="M66 36 H116 V66 H104 V76 L92 66 H66 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <g className="animate-pulse-soft">
        <circle cx="81" cy="51" r="2" fill="currentColor" />
        <circle cx="91" cy="51" r="2" fill="currentColor" />
        <circle cx="101" cy="51" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

function DottedMultipleLayers({ className = '' }) {
  // Agricultural leaf + Event cloche/arch under one dotted roof
  return (
    <svg viewBox="16 10 124 72" preserveAspectRatio="xMinYMin meet" fill="none" className={className} aria-hidden="true">
      {/* One Roof outline */}
      <polyline
        points="18,40 70,14 122,40"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 2.5"
        className="animate-dash-flow"
      />
      <rect
        x="26"
        y="40"
        width="88"
        height="36"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <line x1="70" y1="40" x2="70" y2="76" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" strokeOpacity="0.5" />
      {/* Left side under roof: Agricultural leaf */}
      <path
        d="M36 68 C36 52 48 46 60 48 C58 60 50 68 36 68 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Right side under roof: Event / Catering cloche */}
      <path
        d="M80 66 A14 14 0 0 1 108 66 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="94" cy="49" r="2" fill="currentColor" className="animate-pulse-soft" />
      <line x1="78" y1="68" x2="110" y2="68" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const GRAPHIC_MAP = {
  CheckCircle2: DottedQualitySeal,
  ShieldCheck: DottedReliableShield,
  PackageCheck: DottedFlexibleTiers,
  HeartHandshake: DottedCustomerOrbit,
  Layers: DottedMultipleLayers,
};

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [lightPos, setLightPos] = useState({ x: 75, y: 25 });
  const gridRef = useCardFloatIn('.why-card');

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setLightPos({ x: Math.round(x), y: Math.round(y) });
  };

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="w-full px-[20px] sm:px-[50px]">
        {/* Upper Zone: Clean Editorial Title + Intro Copy (no grid lines) */}
        <div className="mb-12 flex flex-col gap-4">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight text-[#1F2421] leading-[1.06]">
            <ScrollReveal
              as="span"
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.08}
              smoothing={1.1}
              baseOpacity={0.12}
              baseRotation={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 55%"
              containerClassName="block"
              textClassName="font-display text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight text-[#1F2421] leading-[1.06]"
            >
              Why
            </ScrollReveal>
            <ScrollReveal
              as="span"
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.08}
              smoothing={1.1}
              baseOpacity={0.12}
              baseRotation={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 50%"
              containerClassName="block"
              textClassName="font-display text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight text-[#1F2421] leading-[1.06]"
            >
              Choose Us
            </ScrollReveal>
          </h2>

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
            containerClassName="max-w-xl"
            textClassName="text-sm sm:text-[15px] leading-relaxed text-[#434B46]"
          >
            Whether you are sourcing everyday food staples or planning an important celebration, our focus remains consistent across every order and event.
          </ScrollReveal>
        </div>

        {/* Lower Zone: 5 Vertical Editorial Cards */}
        <div
          ref={gridRef}
          onMouseLeave={() => setActiveIndex(null)}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#1F2421]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#1F2421]/10 overflow-hidden"
        >
          {/* Sliding Active Green Highlight across the 5 columns on desktop */}
          <div
            aria-hidden="true"
            className={`hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-1/5 transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeIndex !== null ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: `translateX(${(activeIndex ?? 0) * 100}%)`,
              background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, #98B86A 0%, #4E6733 46%, #25381A 100%)`,
            }}
          />

          {WHY_CHOOSE_US.map((item, idx) => {
            const Graphic = GRAPHIC_MAP[item.icon] || DottedQualitySeal;
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.title}
                onMouseEnter={(e) => {
                  setActiveIndex(idx);
                  handleCardMouseMove(e);
                }}
                onMouseMove={handleCardMouseMove}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                className="why-card group relative z-10 flex flex-col cursor-pointer outline-none transition-colors duration-300"
              >
                {/* Highlighted Organic Green Card State */}
                <div
                  className={`relative flex-1 flex flex-col justify-between overflow-hidden pt-5 px-7 pb-7 transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'text-white' : 'bg-transparent text-[#1F2421]'
                  }`}
                >
                  {/* Mobile / Tablet fallback highlight layer */}
                  <div
                    aria-hidden="true"
                    className={`lg:hidden pointer-events-none absolute inset-0 transition-opacity duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, #98B86A 0%, #4E6733 46%, #25381A 100%)`,
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className={`w-full max-w-[150px] transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'scale-[1.03] text-white'
                          : 'scale-100 text-[#1F2421]/40 group-hover:scale-[1.03] group-hover:text-[#1B3B2B]/75'
                      }`}
                    >
                      <Graphic className="h-[88px] w-full" />
                    </div>

                    <h3
                      className={`mt-6 font-display text-xl sm:text-[22px] font-medium leading-snug tracking-tight transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-white' : 'text-[#1F2421]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-3 text-xs sm:text-[13px] leading-relaxed transition-colors duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-white/90' : 'text-[#55605A]'
                      }`}
                    >
                      {item.description}
                    </p>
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
