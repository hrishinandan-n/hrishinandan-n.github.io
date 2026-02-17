function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-2xl space-y-3 sm:mb-10">
      {eyebrow ? (
        <p className="inline-flex rounded-full border border-accent/30 bg-accentSoft px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
