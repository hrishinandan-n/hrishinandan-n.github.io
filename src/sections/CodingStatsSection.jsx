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
        {boards.map((board) => {
          const isLeetCodeCard =
            String(board.id || "").toLowerCase().includes("leetcode") ||
            String(board.title || "").toLowerCase().includes("leetcode");
          const isGitHubCard =
            String(board.id || "").toLowerCase().includes("github") ||
            String(board.title || "").toLowerCase().includes("github");
          const cardMeta = isGitHubCard
            ? {
                label: "GitHub",
                badgeClass: "border-cyan-400/35 bg-cyan-500/10 text-cyan-100",
                borderClass: "hover:border-cyan-400/45",
                glowClass: "bg-cyan-400/20"
              }
            : {
                label: "LeetCode",
                badgeClass: "border-sky-400/35 bg-sky-500/10 text-sky-100",
                borderClass: "hover:border-sky-400/45",
                glowClass: "bg-sky-400/20"
              };

          return (
            <article
              key={board.id}
              className={`section-fade group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900/80 via-slate-900/65 to-slate-950/85 p-3.5 backdrop-blur-sm transition duration-300 sm:p-4 ${cardMeta.borderClass}`}
            >
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full blur-3xl ${cardMeta.glowClass}`}
              />

              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className={`inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${cardMeta.badgeClass}`}>
                    {cardMeta.label}
                    {board.time ? ` • ${board.time}` : ""}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-ink sm:text-lg">
                    {board.title}
                  </h3>
                  {board.description ? (
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{board.description}</p>
                  ) : null}
                </div>
                {board.website ? (
                  <a
                    href={board.website}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-full border border-slate-700 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-200 transition hover:border-accent hover:text-accent"
                  >
                    Open
                  </a>
                ) : null}
              </div>

              {isGitHubCard && board.heatmapImage ? (
                <div className="relative mt-3 space-y-2.5">
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/75 p-2">
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Streak
                    </p>
                    <div className="flex min-h-[118px] items-center justify-center sm:min-h-[124px]">
                      <img
                        src={board.image}
                        alt={`${board.title} live board`}
                        loading="lazy"
                        className="h-auto w-full max-w-[560px] object-contain"
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/75 p-2">
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Heatmap
                    </p>
                    <div className="flex min-h-[132px] items-center justify-center sm:min-h-[146px]">
                      <img
                        src={board.heatmapImage}
                        alt={`${board.title} contribution heatmap`}
                        loading="lazy"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/75 p-1.5 sm:p-2">
                  <div
                    className={`flex items-center justify-center ${
                      isLeetCodeCard ? "min-h-[220px] sm:min-h-[236px]" : "min-h-[130px] sm:min-h-[145px]"
                    }`}
                  >
                    <img
                      src={board.image}
                      alt={`${board.title} live board`}
                      loading="lazy"
                      className={`w-full object-contain ${isLeetCodeCard ? "max-w-[560px]" : ""}`}
                    />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CodingStatsSection;
