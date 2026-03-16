export default function Contact() {
  return (
    <section id="contact" className="bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Contact
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Looking for a software engineer who can build, think, and communicate clearly?
        </h2>
        <p className="mt-6 max-w-3xl leading-8 text-slate-300">
          I’m open to software engineering opportunities where I can contribute
          to product-focused teams, solve practical technical problems, and keep
          growing through meaningful work.
        </p>

        <div className="mt-8 space-y-3 text-slate-300">
          <p>Email: qjernigan@student.mtsac.edu</p>
          <p>Location: Walnut, California</p>
        </div>

        <div className="mt-8 flex gap-4">
          <a
            href="mailto:qjernigan@student.mtsac.edu"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Email Quinton
          </a>
          <a
            href="/Quinton Resume.pdf"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
          >
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
}