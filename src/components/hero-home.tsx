import Link from "next/link";

export function HeroHome() {
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-92px)] w-full max-w-7xl flex-col justify-center px-6 pt-32 pb-40 text-center lg:px-8">
      <div className="flex flex-col items-center">
        <h1 className="font-display animate-fade-rise text-balance max-w-7xl text-5xl leading-[0.95] tracking-[-2.46px] text-white sm:text-7xl md:text-8xl">
          Focus in a Distracted World
        </h1>

        <p className="animate-fade-rise-delay text-balance mt-8 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
          We're designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12">
          <Link
            href="/journey"
            className="liquid-glass inline-flex items-center justify-center rounded-full px-14 py-5 text-base text-white hover:scale-[1.03] active:scale-[0.99]"
          >
            Begin Journey
          </Link>
        </div>
      </div>
    </section>
  );
}

