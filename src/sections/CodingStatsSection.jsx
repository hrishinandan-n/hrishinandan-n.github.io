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
                badgeClass: "border-accent/45 bg-accent/15 text-white",
                borderClass: "hover:border-accent/60"
              }
            : {
                label: "LeetCode",
                badgeClass: "border-accentSoft/45 bg-accentSoft/15 text-accentSoft",
                borderClass: "hover:border-accentSoft/60"
              };

          return (
            <article
              key={board.id}
              className={`section-fade glass-card glass-hover group p-3.5 transition duration-300 sm:p-4 ${cardMeta.borderClass}`}
            >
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
                    className="shrink-0 rounded-full border border-white/30 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-200 transition hover:border-accent hover:text-accent"
                  >
                    Open
                  </a>
                ) : null}
              </div>

              {isGitHubCard && board.heatmapImage ? (
                <div className="relative mt-3 space-y-2.5">
                  <div className="glass-subcard overflow-hidden p-2">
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
                  <div className="glass-subcard overflow-hidden p-2">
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
                <div className="glass-subcard relative mt-3 overflow-hidden p-1.5 sm:p-2">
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
