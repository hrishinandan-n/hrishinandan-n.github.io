import GlassCard from "../components/cards/GlassCard";
import SectionHeading from "../components/layout/SectionHeading";

const DEFAULT_ABOUT_META = {
  intro:
    "I focus on building reliable interfaces that feel fast, accessible, and distinctly human. My work blends product thinking with clean engineering execution.",
  cvLabel: "Download CV",
  cvUrl: "#"
};

function AboutSection({ about, aboutMeta }) {
  const meta = aboutMeta || DEFAULT_ABOUT_META;

  return (
    <section id="about" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="About"
        title="Building products with clarity, speed, and personality"
        description="Glassmorphism cards summarize my working style and delivery philosophy."
      />

      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-700 bg-panel/70 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-sm leading-relaxed text-slate-300">{meta.intro}</p>
        <a
          href={meta.cvUrl}
          className="inline-flex w-fit rounded-full border border-accent/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-accent transition hover:bg-accent hover:text-slate-950"
          download
        >
          {meta.cvLabel}
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {about.map((item) => (
          <GlassCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default AboutSection;
