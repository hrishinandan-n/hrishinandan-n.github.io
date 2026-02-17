import { useState } from "react";

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  message: ""
};

const DEFAULT_FORM_META = {
  title: "Project Inquiry Form",
  time: "Connected with Google Apps Script",
  description: "Use this form to send me a message directly.",
  appScriptUrl: "",
  sheetId: "",
  successMessage: "Message sent successfully.",
  errorMessage: "Could not submit your message right now."
};

const DEFAULT_SOCIALS = [];

function ContactSection({ contactForm, contactSocials, site }) {
  const formMeta = contactForm || DEFAULT_FORM_META;
  const socials = contactSocials || DEFAULT_SOCIALS;
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasEndpoint = Boolean(
    formMeta.appScriptUrl && !formMeta.appScriptUrl.includes("REPLACE_WITH")
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!hasEndpoint) {
      setStatus({
        type: "error",
        message: "Set your Apps Script web app URL in portfolioData.json before submitting."
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const payload = {
        ...formState,
        sheetId: formMeta.sheetId,
        source: "portfolio-contact-form",
        submittedAt: new Date().toISOString()
      };

      const response = await fetch(formMeta.appScriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });

      const rawResponse = await response.text();
      let parsedResponse = null;

      try {
        parsedResponse = rawResponse ? JSON.parse(rawResponse) : {};
      } catch (_) {
        throw new Error("Apps Script did not return JSON. Verify deployed web app URL.");
      }

      if (!response.ok || parsedResponse?.ok === false) {
        throw new Error(
          parsedResponse?.message || `Submission failed with status ${response.status}`
        );
      }

      setFormState(INITIAL_FORM_STATE);
      setStatus({
        type: "success",
        message: parsedResponse?.message || formMeta.successMessage || "Message sent successfully."
      });
    } catch (error) {
      const detail = error?.message ? ` (${error.message})` : "";
      console.error("Contact form submission error:", error);
      setStatus({
        type: "error",
        message: `${
          formMeta.errorMessage ||
          "Could not submit right now. Please verify your Apps Script deployment and sheet access."
        }${detail}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell scroll-mt-24">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-700/80 bg-slate-900/70 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">Contact</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Let us work on your next product milestone
          </h2>
          <p className="mt-1 text-sm text-slate-300">{site.tagline}</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_220px] lg:items-start">
          <form
            onSubmit={handleSubmit}
            className="section-fade rounded-2xl border border-slate-700 bg-panel/80 p-4 shadow-lift sm:p-5"
          >
            <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{formMeta.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{formMeta.description}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-accent">{formMeta.time}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-200" htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-900/85 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-accent"
                  placeholder="Your name"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-200" htmlFor="contact-email">
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-900/85 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-accent"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-200 sm:col-span-2" htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={3}
                  value={formState.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-900/85 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-accent"
                  placeholder="Tell me about your project"
                />
              </label>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-accent px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {!hasEndpoint ? (
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-300">
                  Apps Script URL not configured
                </span>
              ) : null}
            </div>

            {status.message ? (
              <p
                className={`mt-2.5 text-xs ${
                  status.type === "success" ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {status.message}
              </p>
            ) : null}
          </form>

          <div className="section-fade rounded-2xl border border-slate-700 bg-panel/70 p-3 lg:sticky lg:top-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
              Social Profiles
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              {socials.map((item) => (
                <a
                  key={item.id}
                  href={item.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.title}
                  title={item.title}
                  className="group flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/75 px-2.5 py-1.5 transition hover:border-accent hover:bg-slate-800"
                >
                  <img src={item.image} alt={item.title} className="h-4 w-4 object-contain" />
                  <span className="text-xs font-semibold text-slate-100">{item.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
