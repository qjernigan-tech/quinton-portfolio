export default function About() {
  return (
    <section id="about" className="bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          About
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Recruiter-focused, engineering-grounded, and ready to contribute.
        </h2>
        <p className="mt-6 max-w-3xl leading-8 text-slate-300">
          I’m a software engineer with a strong interest in JavaScript
          engineering, mobile development, and full-stack systems that solve
          practical problems. I enjoy building software that combines clean
          architecture, backend integration, and user-friendly experiences.
        </p>
        <p className="mt-4 max-w-3xl leading-8 text-slate-300">
          My approach focuses on modular design, reliable asynchronous workflows,
          maintainable code, and systems that teams can extend with confidence.
        </p>
      </div>
    </section>
  );
}