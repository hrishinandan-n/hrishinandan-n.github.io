import ElevationCard from "../components/cards/ElevationCard";
import SectionHeading from "../components/layout/SectionHeading";

function AchievementsSection({ achievements }) {
  return (
    <section id="achievements" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Achievements"
        title="Milestones that moved product outcomes"
        description="Grid-based elevation cards emphasize impact and chronology."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {achievements.map((item) => (
          <ElevationCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default AchievementsSection;
