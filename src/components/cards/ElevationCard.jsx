function ElevationCard({ item }) {
  return (
    <article className="section-fade rounded-3xl border border-slate-700 bg-panel p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <img src={item.image} alt={item.title} className="mb-5 h-40 w-full rounded-2xl object-cover" />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.time}</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
    </article>
  );
}

export default ElevationCard;
