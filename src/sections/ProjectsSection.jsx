import CarouselCard from "../components/cards/CarouselCard";
import CarouselTrack from "../components/cards/CarouselTrack";
import OverlayCard from "../components/cards/OverlayCard";
import SectionHeading from "../components/layout/SectionHeading";

function ProjectsSection({ projects }) {
  const highlightedProjects = projects.filter((project) => project.highlighted);

  return (
    <section id="projects" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Projects"
        title="Featured builds and product systems"
        description="Highlighted image overlays pair with a swipe-friendly project carousel."
      />

      <div className="mb-6 grid gap-5 lg:grid-cols-2">
        {highlightedProjects.map((item) => (
          <OverlayCard key={item.id} item={item} />
        ))}
      </div>

      <CarouselTrack
        items={projects}
        ariaLabel="Projects carousel"
        renderItem={(item) => <CarouselCard item={item} type="project" />}
      />
    </section>
  );
}

export default ProjectsSection;
