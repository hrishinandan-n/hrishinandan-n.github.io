import { useState } from "react";

function FlipCard({ item, frontLabel = "Card" }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article
      className={`flip-card section-fade cursor-pointer ${flipped ? "is-flipped" : ""}`}
      onClick={() => setFlipped((current) => !current)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setFlipped((current) => !current);
        }
      }}
      aria-label={`${item.title} details`}
    >
      <div className="flip-card-inner">
        <div className="flip-card-face overflow-hidden rounded-3xl border border-slate-700 bg-panel shadow-sm">
          <img src={item.image} alt={item.title} className="h-44 w-full object-cover" />
          <div className="space-y-3 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{frontLabel}</p>
            <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
            <p className="text-sm text-slate-400">Tap or hover to flip</p>
          </div>
        </div>

        <div className="flip-card-face flip-card-back rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white shadow-lift">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accentSoft">{item.time}</p>
          <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-100">{item.description}</p>
        </div>
      </div>
    </article>
  );
}

export default FlipCard;
