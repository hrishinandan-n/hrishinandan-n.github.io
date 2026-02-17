function TimelineCard({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <article
      className={`section-fade relative md:w-1/2 ${
        isEven ? "md:pr-10" : "md:ml-auto md:pl-10"
      }`}
    >
      <span
        className={`absolute top-8 hidden h-4 w-4 rounded-full border-4 border-base bg-accent md:block ${
          isEven ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
        }`}
      />
      <div className="rounded-3xl border border-slate-700 bg-panel p-6 shadow-sm transition duration-300 hover:shadow-lift">
        <img src={item.image} alt={item.title} className="h-36 w-full rounded-2xl object-cover" />
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.time}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
      </div>
    </article>
  );
}

export default TimelineCard;
