import HeroSection from '@/components/HeroSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <section className="min-h-screen bg-[#1a1d24] flex flex-col items-center justify-center gap-6 px-6 border-t border-white/10">
        <span className="text-white/30 text-xs uppercase tracking-widest">
          Scroll-driven animation
        </span>
        <p className="text-white/60 text-center text-lg max-w-md">
          The hero responds to scroll. Scroll back up to see the headline and car again.
        </p>
        <div className="h-px w-16 bg-white/20 rounded-full" />
      </section>
    </main>
  );
}
