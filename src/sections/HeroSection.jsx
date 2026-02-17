function HeroSection({ hero, site }) {
  return (
    <section id="hero" className="section-shell section-fade scroll-mt-24 pt-20">
      <div className="grid gap-8 rounded-[2rem] border border-slate-700/70 bg-slate-900/65 p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:p-12">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-accent/30 bg-accentSoft px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {site.role}
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          {/* <p className="text-base font-semibold text-slate-300 sm:text-lg">{hero.time}</p> */}
          <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-lg">{hero.description}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-950 transition hover:bg-cyan-300"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{site.location}</p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-accent/35 to-sky-900/45 blur-2xl" />
          <img
            src={hero.image}
            alt={hero.title}
            className="relative h-[22rem] w-full rounded-[1.75rem] border border-slate-700/80 object-cover shadow-lift sm:h-[27rem]"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
