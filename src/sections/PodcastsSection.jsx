import CarouselCard from "../components/cards/CarouselCard";
import CarouselTrack from "../components/cards/CarouselTrack";
import SectionHeading from "../components/layout/SectionHeading";

function PodcastsSection({ podcasts }) {
  return (
    <section id="podcasts" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Podcasts"
        title="Conversations on engineering leadership"
        description="Swipe-enabled carousel cards for episode discovery on mobile and desktop."
      />
      <CarouselTrack
        items={podcasts}
        ariaLabel="Podcasts carousel"
        renderItem={(item) => <CarouselCard item={item} type="podcast" />}
      />
    </section>
  );
}

export default PodcastsSection;
