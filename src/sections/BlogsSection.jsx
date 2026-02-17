import CarouselCard from "../components/cards/CarouselCard";
import CarouselTrack from "../components/cards/CarouselTrack";
import OverlayCard from "../components/cards/OverlayCard";
import SectionHeading from "../components/layout/SectionHeading";

function BlogsSection({ blogs }) {
  const highlightedBlogs = blogs.filter((blog) => blog.highlighted);

  return (
    <section id="blogs" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Blogs"
        title="Writing focused on frontend craft and product strategy"
        description="Featured articles use image overlays, while all posts appear in a horizontal carousel."
      />

      <div className="mb-6 grid gap-5 lg:grid-cols-2">
        {highlightedBlogs.map((item) => (
          <OverlayCard key={item.id} item={item} />
        ))}
      </div>

      <CarouselTrack
        items={blogs}
        ariaLabel="Blogs carousel"
        renderItem={(item) => <CarouselCard item={item} type="blog" />}
      />
    </section>
  );
}

export default BlogsSection;
