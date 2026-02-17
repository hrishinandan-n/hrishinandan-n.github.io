import SectionHeading from "../components/layout/SectionHeading";

function CodingStatsSection({ codingStats }) {
  if (!codingStats) {
    return null;
  }

  const boards = [codingStats.github, codingStats.leetcode].filter(Boolean);

  return (
    <section id="coding-stats" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Coding"
        title={codingStats.title}
        description={codingStats.description}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {boards.map((board) => (
          <article
            key={board.id}
            className="section-fade rounded-2xl border border-slate-700 bg-panel/80 p-4 shadow-lift sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                  {board.time}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                  {board.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{board.description}</p>
              </div>
              {board.website ? (
                <a
                  href={board.website}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-full border border-slate-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-200 transition hover:border-accent hover:text-accent"
                >
                  Profile
                </a>
              ) : null}
            </div>

            <div className="mt-3 overflow-hidden rounded-xl border border-slate-700 bg-slate-950/80">
              <img
                src={board.image}
                alt={`${board.title} live board`}
                loading="lazy"
                className="h-auto w-full"
              />
            </div>

            {board.heatmapImage ? (
              <div className="mt-3 overflow-hidden rounded-xl border border-slate-700 bg-slate-950/80 p-2">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  GitHub Contribution Heatmap
                </p>
                <img
                  src={board.heatmapImage}
                  alt={`${board.title} contribution heatmap`}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export default CodingStatsSection;
