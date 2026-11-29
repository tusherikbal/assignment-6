interface HeroProps {
  heroImage?: string;
}

export default function Hero({ heroImage }: HeroProps) {
  return (
    <section className="border-b border-neutral-800 bg-gradient-to-b from-neutral-950 to-[#0a0a0a]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12">
        {/* Left Content */}
        <div className="space-y-5 lg:col-span-7">
          <p className="inline-block rounded border border-[#ccff00]/30 bg-[#ccff00]/10 px-3 py-1 text-xs font-bold tracking-widest text-[#ccff00] uppercase">
            WORKOUT LIBRARY
          </p>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            TRAIN WITH INTENT. LOG EVERY SET.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today&apos;s plan, and watch the week&apos;s work add up.
          </p>

          <div className="pt-2">
            <a
              href="#library"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#ccff00] px-6 py-3.5 text-sm font-extrabold tracking-wide text-black uppercase transition hover:brightness-95"
            >
              <span>BROWSE WORKOUTS</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-4 shadow-2xl">
            {heroImage ? (
              <img
                src={heroImage}
                alt="Strength training lift preview"
                className="h-72 w-full rounded-xl object-contain bg-neutral-950 p-4 sm:h-80"
              />
            ) : (
              <div className="flex h-72 w-full flex-col items-center justify-center rounded-xl bg-neutral-950 p-6 text-center sm:h-80">
                <span className="font-display text-3xl font-bold tracking-wider text-[#ccff00]">
                  12 CORE LIFTS
                </span>
                <p className="mt-2 text-xs uppercase tracking-widest text-neutral-400">
                  Strength • Conditioning • Progressive Overload
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}