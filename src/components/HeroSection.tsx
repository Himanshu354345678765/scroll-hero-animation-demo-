'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: '58%', label: 'Increase in pick up point use' },
  { value: '23%', label: 'Decreased in customer phone calls' },
  { value: '27%', label: 'Increase in pick up point use' },
  { value: '40%', label: 'Decreased in customer phone calls' },
];

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const visualRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const stats = statsRef.current;
    const visual = visualRef.current;
    const glow = glowRef.current;
    if (!section || !headline || !stats || !visual || !glow) return;

    const ctx = gsap.context(() => {
      const chars = headline.querySelectorAll('.char');
      gsap.set(chars, { opacity: 0, y: 24 });
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 0.2,
      });

      const items = statItemsRef.current.filter(Boolean);
      gsap.set(items, { opacity: 0, y: 20 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.8,
      });

      gsap.to(stats, {
        scrollTrigger: { trigger: section, start: 'top center', end: 'bottom top', scrub: 1.2 },
        y: 60,
        ease: 'none',
      });

      gsap.to(visual, {
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 1.4 },
        y: -220,
        x: 120,
        scale: 1.05,
        rotate: 4,
        ease: 'power3.out',
      });

      gsap.to(glow, {
        scale: 1.05,
        opacity: 0.35,
        duration: 2.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#1a1d24]"
    >
      <div
        ref={visualRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform pt-[8%]"
        aria-hidden
      >
        <div className="w-[min(95vw,560px)] aspect-[4/2.1] flex items-end justify-center relative">
          <div
            ref={glowRef}
            className="absolute inset-0 bg-cyan-400/18 rounded-full scale-95"
            style={{ filter: 'blur(70px)' }}
          />
          <svg
            viewBox="0 0 400 180"
            className="w-full h-full relative z-10"
            fill="none"
            style={{
              filter: 'drop-shadow(0 18px 40px rgba(15,23,42,0.95))',
            }}
          >
            <defs>
              <linearGradient id="carBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#0b1120" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="carWindows" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#93c5fd" />
              </linearGradient>
              <linearGradient id="carTrim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f9fafb" />
                <stop offset="100%" stopColor="#d1d5db" />
              </linearGradient>
            </defs>
            <path
              d="M40 118 H84 C101 94 120 80 152 80 H252 C270 80 289 88 300 100 L328 118 H364 C370 118 374 121 376 126 L384 140 H32 L40 122 C42 120 44 118 40 118 Z"
              fill="url(#carBody)"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <path
              d="M132 80 H210 C226 80 240 86 250 98 L178 98 H126 L136 84 C138 82 129 80 132 80 Z"
              fill="url(#carWindows)"
            />
            <rect x="54" y="118" width="294" height="3" rx="1.5" fill="url(#carTrim)" opacity="0.85" />
            <rect x="38" y="120" width="16" height="10" rx="3" fill="#020617" opacity="0.95" />
            <rect x="334" y="120" width="22" height="10" rx="3" fill="#020617" opacity="0.95" />
            <circle cx="334" cy="118" r="4" fill="#fee2e2" />
            <circle cx="46" cy="118" r="4" fill="#fef9c3" />
            <g>
              <circle cx="116" cy="140" r="16" fill="#020617" />
              <circle cx="116" cy="140" r="9" fill="#1e293b" />
              <circle cx="116" cy="140" r="3" fill="#e5e7eb" />
            </g>
            <g>
              <circle cx="286" cy="140" r="16" fill="#020617" />
              <circle cx="286" cy="140" r="9" fill="#1e293b" />
              <circle cx="286" cy="140" r="3" fill="#e5e7eb" />
            </g>
          </svg>
        </div>
      </div>

      <div className="relative z-10 px-6 text-center max-w-5xl mx-auto w-full">
        <h1
          ref={headlineRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase mb-14 md:mb-20"
          style={{ letterSpacing: '0.32em' }}
        >
          <div className="flex flex-wrap justify-center items-start gap-x-4 md:gap-x-6">
            <span className="inline-flex">
              {'W E L C O M E'.split('').map((char, i) => (
                <span key={`l1-${i}`} className="char inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
            <span className="inline-flex -mt-2 md:-mt-3">
              {'I T'.split('').map((char, i) => (
                <span key={`it-${i}`} className="char inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </div>
          <div className="flex justify-center mt-2 md:mt-3 ml-[0.12em]">
            {'Z F I Z Z'.split('').map((char, i) => (
              <span key={`l2-${i}`} className="char inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </h1>

        <div ref={statsRef} className="relative grid grid-cols-2 max-w-2xl mx-auto gap-4 md:gap-6">
          <div
            className="absolute left-1/2 top-0 -translate-x-px w-px h-[calc(50%-0.5rem)] bg-slate-400/60 pointer-events-none hidden sm:block"
            aria-hidden
          />
          {STATS.map((stat, i) => (
            <div
              key={i}
              ref={(el) => { statItemsRef.current[i] = el; }}
              className="rounded-xl bg-slate-900/50 backdrop-blur-md px-5 py-5 md:px-6 md:py-6 border border-violet-500/20 shadow-[0_18px_40px_rgba(15,23,42,0.9)]"
            >
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-white/80 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
