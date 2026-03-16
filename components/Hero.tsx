export default function Hero() {
  return (
    <section id="top" className="bg-slate-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Software Engineer
        </p>
        <h2 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">
          I build reliable software systems that are cleanly engineered and easy to use.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Quinton Jernigan is a software engineer focused on JavaScript, mobile
          development, backend-connected systems, and thoughtful user experience.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}