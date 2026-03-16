export default function EngineeringApproach() {
  const principles = [
    {
      title: "Build with clarity",
      text: "Prefers clean structure, readable code, and modular components so systems remain easier to maintain and extend.",
    },
    {
      title: "Design around real workflows",
      text: "Thinks about how users actually move through an application, then shapes interfaces and backend flows around that behavior.",
    },
    {
      title: "Separate responsibilities well",
      text: "Keeps frontend, backend, validation, and data concerns clearly divided to reduce complexity and improve reliability.",
    },
    {
      title: "Improve through iteration",
      text: "Treats software as something refined over time through testing, debugging, feedback, and architectural adjustments.",
    },
  ];

  return (
    <section id="approach" className="bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Engineering Approach
        </p>

        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Software built with structure, usability, and long-term thinking.
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-slate-300">
          Quinton approaches software engineering with a balance of product
          thinking and technical discipline focusing on clean architecture,
          practical problem solving, and user experiences that remain simple even
          when the system underneath is complex.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}