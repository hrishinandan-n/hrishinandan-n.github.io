function GlassCard({ item }) {
  return (
    <article className="section-fade rounded-3xl border border-slate-700/70 bg-slate-900/55 p-6 shadow-sm backdrop-blur-md">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.time}</p>
      <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-200">{item.description}</p>
      {item.website ? (
        <a
          href={item.website}
          className="mt-4 inline-flex rounded-full border border-accent/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent transition hover:bg-accent hover:text-slate-950"
        >
          Open Link
        </a>
      ) : null}
    </article>
  );
}

export default GlassCard;
