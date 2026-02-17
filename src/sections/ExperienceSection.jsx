import SectionHeading from "../components/layout/SectionHeading";
import TimelineCard from "../components/cards/TimelineCard";

function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Experience"
        title="Professional timeline"
        description="Alternating timeline cards communicate role progression clearly."
      />
      <div className="relative space-y-6 before:absolute before:left-2 before:top-0 before:h-full before:w-[2px] before:bg-slate-700 md:before:left-1/2 md:before:-translate-x-1/2">
        {experience.map((item, index) => (
          <TimelineCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
