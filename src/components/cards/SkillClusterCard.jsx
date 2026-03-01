function SkillClusterCard({ category }) {
  const skills = Array.isArray(category?.items) ? category.items : [];

  return (
    <article className="section-fade glass-subcard p-4 sm:p-5">
      <div className="mb-4">
        <h3 className="font-display text-base font-semibold text-ink sm:text-lg">{category.title}</h3>
      </div>

      <ul className="grid gap-2">
        {skills.map((skill) => (
          <li key={skill.id || skill.name} className="rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2.5">
            <p className="text-sm font-medium text-slate-100">{skill.name}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default SkillClusterCard;
