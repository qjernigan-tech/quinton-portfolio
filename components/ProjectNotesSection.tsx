type NoteItem = {
  title: string;
  body: string;
};

type ProjectNotesSectionProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  intro: string;
  highlights: NoteItem[];
  status?: {
    label: string;
    text: string;
  };
};

export default function ProjectNotesSection({
  id,
  eyebrow = "Development Notes",
  heading,
  intro,
  highlights,
  status,
}: ProjectNotesSectionProps) {
  return (
    <section
      id={id}
      className="bg-slate-50 px-6 py-20 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            {eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {heading}
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            {intro}
          </p>

          {status && (
            <div className="mt-6 inline-flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
              <span className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />
              <div>
                <span className="font-semibold">{status.label}: </span>
                <span>{status.text}</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <h3 className="text-lg font-semibold tracking-tight">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}