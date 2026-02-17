import SectionHeading from "../components/layout/SectionHeading";
import TimelineCard from "../components/cards/TimelineCard";

function TalksSection({ talks }) {
  return (
    <section id="talks" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Talks"
        title="Conference sessions and workshops"
        description="Timeline cards emphasize event chronology and speaking focus."
      />
      <div className="relative space-y-6 before:absolute before:left-2 before:top-0 before:h-full before:w-[2px] before:bg-slate-700 md:before:left-1/2 md:before:-translate-x-1/2">
        {talks.map((item, index) => (
          <TimelineCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

export default TalksSection;
