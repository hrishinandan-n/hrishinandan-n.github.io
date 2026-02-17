function OverlayCard({ item }) {
  return (
    <article className="group section-fade relative overflow-hidden rounded-3xl border border-slate-700 shadow-sm">
      <img
        src={item.image}
        alt={item.title}
        className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-95 transition duration-300" />
      <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-white transition duration-300 group-hover:translate-y-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accentSoft">{item.time}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{item.title}</h3>
        <p className="mt-2 text-sm text-slate-100">{item.description}</p>
      </div>
    </article>
  );
}

export default OverlayCard;
