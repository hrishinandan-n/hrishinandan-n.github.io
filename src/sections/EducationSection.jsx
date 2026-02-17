import ElevationCard from "../components/cards/ElevationCard";
import SectionHeading from "../components/layout/SectionHeading";

function EducationSection({ education }) {
  return (
    <section id="education" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Education"
        title="Academic and professional learning path"
        description="Structured elevation cards keep credentials easy to scan."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {education.map((item) => (
          <ElevationCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
