import SkillClusterCard from "../components/cards/SkillClusterCard";
import SectionHeading from "../components/layout/SectionHeading";

const DEFAULT_SKILLS = {
  headline:
    "Core skills I use in real project work across machine learning, backend systems, frontend, and tooling.",
  categories: []
};

function SkillsSection({ skills }) {
  const safeSkills = { ...DEFAULT_SKILLS, ...(skills || {}) };
  const categories = Array.isArray(safeSkills.categories)
    ? safeSkills.categories.filter((category) => Array.isArray(category?.items) && category.items.length)
    : [];

  return (
    <section id="skills" className="section-shell perf-section scroll-mt-24">
      <SectionHeading eyebrow="Skills" description={safeSkills.headline} />

      {categories.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <SkillClusterCard key={category.id || category.title} category={category} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-6 text-sm text-slate-300">
          Add your categories under{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">skills.categories</code> in{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">src/data/skills.json</code>.
        </div>
      )}
    </section>
  );
}

export default SkillsSection;
