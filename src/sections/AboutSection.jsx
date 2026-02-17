import SectionHeading from "../components/layout/SectionHeading";

const DEFAULT_ABOUT_META = {
  intro:
    "I focus on building reliable interfaces that feel fast, accessible, and distinctly human. My work blends product thinking with clean engineering execution.",
  cvLabel: "Download CV",
  cvUrl: "#"
};

const DEFAULT_SOCIALS = [];

function AboutSection({ aboutMeta, contactSocials }) {
  const meta = aboutMeta || DEFAULT_ABOUT_META;
  const socials = contactSocials || DEFAULT_SOCIALS;

  return (
    <section id="about" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="About"
        // title="Building products with clarity, speed, and personality"
        // description="A quick summary of my focus and the platforms where I share my work."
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

      {socials.length ? (
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
            Social Profiles
          </p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {socials.map((item) => (
              <a
                key={item.id}
                href={item.website}
                target="_blank"
                rel="noreferrer"
                className="group section-fade flex min-h-[84px] items-center gap-3 rounded-2xl border border-slate-700 bg-panel/75 px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-lift"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-slate-600 bg-slate-900/80 transition duration-300 group-hover:border-accent/70 group-hover:bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-7 w-7 object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default AboutSection;
