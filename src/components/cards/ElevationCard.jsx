import { useEffect, useState } from "react";

function ElevationCard({ item, enableImagePopup = false }) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const hasReferenceLink = Boolean(item.website);
  const accentToken = {
    glow: "bg-accent/25",
    borderHover: "hover:border-accent/45",
    time: "text-accent",
    link: "border-accent/45 text-accent hover:bg-accent hover:text-slate-950",
    imageBorder: "hover:border-accent/35"
  };

  useEffect(() => {
    if (!isPreviewOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPreviewOpen]);

  return (
    <>
      <article
        className={`group section-fade relative overflow-hidden rounded-3xl border border-slate-700 bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift ${accentToken.borderHover}`}
      >
        <div
          className={`pointer-events-none absolute -right-12 -top-12 h-24 w-24 rounded-full opacity-0 blur-3xl transition duration-300 group-hover:opacity-100 ${accentToken.glow}`}
        />

        {enableImagePopup ? (
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className={`mb-5 block w-full overflow-hidden rounded-2xl border border-slate-700/60 transition duration-300 ${accentToken.imageBorder}`}
            aria-label={`Open ${item.title} image`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 w-full object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
            />
          </button>
        ) : (
          <img
            src={item.image}
            alt={item.title}
            className="mb-5 h-40 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        )}

        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${accentToken.time}`}>{item.time}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

        {hasReferenceLink ? (
          <a
            href={item.website}
            target="_blank"
            rel="noreferrer"
            className={`mt-4 inline-flex rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] transition ${accentToken.link}`}
          >
            {item.referenceLabel || "Reference"}
          </a>
        ) : null}
      </article>

      {enableImagePopup && isPreviewOpen ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} preview`}
          onClick={() => setIsPreviewOpen(false)}
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsPreviewOpen(false)}
              className="absolute right-2 top-2 z-10 rounded-full border border-slate-500 bg-slate-950/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-slate-100"
            >
              Close
            </button>
            <img
              src={item.image}
              alt={item.title}
              className="max-h-[90vh] w-full rounded-2xl border border-slate-600 object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default ElevationCard;
