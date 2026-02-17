import FlipCard from "../components/cards/FlipCard";
import SectionHeading from "../components/layout/SectionHeading";

function CertificationsSection({ certifications }) {
  return (
    <section id="certifications" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Certifications"
        title="Verified capabilities"
        description="Interactive flip cards display issue date and core competency details."
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {certifications.map((item) => (
          <FlipCard key={item.id} item={item} frontLabel="Certification" />
        ))}
      </div>
    </section>
  );
}

export default CertificationsSection;
