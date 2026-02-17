function CarouselCard({ item, type }) {
  return (
    <article className="section-fade flex h-full flex-col overflow-hidden rounded-3xl border border-slate-700 bg-panel shadow-sm">
      <img src={item.image} alt={item.title} className="h-44 w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.time}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.github ? (
            <a
              href={item.github}
              className="rounded-full border border-slate-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          ) : null}
          {item.website ? (
            <a
              href={item.website}
              className="rounded-full border border-slate-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              {type === "podcast" ? "Listen" : "Visit"}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default CarouselCard;
