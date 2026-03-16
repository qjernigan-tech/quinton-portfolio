type SkillCard = {
  title: string;
  category: string;
  description: string;
  howHeUsesIt: string[];
  challengesHandled: string[];
};

export default function Skills() {
  const skills: SkillCard[] = [
    {
      title: "JavaScript",
      category: "Core Language",
      description:
        "Uses JavaScript to build interactive frontend experiences, manage application logic, handle asynchronous workflows, and connect interfaces to backend services in real-world systems.",
      howHeUsesIt: [
        "Builds dynamic user interfaces and client-side application behavior",
        "Handles API integration, form validation, and state-driven workflows",
        "Uses async/await and modern JavaScript features to manage non-blocking operations cleanly",
      ],
      challengesHandled: [
        "Debugging asynchronous behavior and inconsistent API responses",
        "Managing state and data flow in growing applications",
        "Reducing complexity in frontend logic as features expand",
      ],
    },
    {
      title: "React & React Native",
      category: "Frontend / Mobile Engineering",
      description:
        "Uses React and React Native to create modular, reusable interfaces for web and mobile applications with emphasis on maintainability, usability, and smooth user interaction.",
      howHeUsesIt: [
        "Builds component-based interfaces that are easier to maintain and scale",
        "Creates structured mobile screens and reusable UI patterns",
        "Connects frontend components to backend data in a clean and user-friendly way",
      ],
      challengesHandled: [
        "Managing component state across multiple views and user flows",
        "Balancing reusable architecture with fast product iteration",
        "Improving responsiveness and clarity in mobile-first interfaces",
      ],
    },
    {
      title: "Node.js & Next.js",
      category: "Backend / Full-Stack Development",
      description:
        "Uses Node.js and Next.js to handle server-side logic, API workflows, validation, and secure business processes that should not live on the client side.",
      howHeUsesIt: [
        "Builds route handlers and server-side logic for backend-connected features",
        "Separates sensitive workflows from the frontend for security and maintainability",
        "Supports application architecture with structured request-response handling",
      ],
      challengesHandled: [
        "Designing safe backend flows for validation and protected operations",
        "Keeping frontend and backend responsibilities clearly separated",
        "Managing integration logic in systems with multiple moving parts",
      ],
    },
    {
      title: "Kotlin & Java",
      category: "Android Development",
      description:
        "Uses Kotlin and Java in Android-oriented problem solving, especially when building structured mobile application logic, handling platform-specific workflows, and improving code safety and readability.",
      howHeUsesIt: [
        "Builds Android application features with strong emphasis on logic and maintainability",
        "Uses Kotlin for cleaner syntax, null safety, and modern Android development patterns",
        "Applies Java knowledge when working with foundational Android concepts and object-oriented logic",
      ],
      challengesHandled: [
        "Handling nullability, app stability, and runtime safety concerns",
        "Structuring Android code so it remains readable as features grow",
        "Debugging mobile-specific behavior across different screens and flows",
      ],
    },
    {
      title: "SQL & Supabase",
      category: "Data & Backend Services",
      description:
        "Uses SQL and Supabase to manage structured data, authentication, relational workflows, and backend-connected application features with a focus on integrity and clarity.",
      howHeUsesIt: [
        "Designs and queries structured data for application workflows",
        "Uses Supabase for authentication, database operations, and backend support",
        "Connects relational data to frontend experiences in a predictable way",
      ],
      challengesHandled: [
        "Designing data relationships that remain clean as the system expands",
        "Preventing duplicate or inconsistent records in user flows",
        "Thinking carefully about permissions, validation, and secure data access",
      ],
    },
    {
      title: "System Design & Problem Solving",
      category: "Engineering Thinking",
      description:
        "Approaches software engineering as a system design problem by thinking about architecture, responsibility boundaries, user workflows, maintainability, and long-term growth from the start.",
      howHeUsesIt: [
        "Breaks complex problems into smaller, more manageable technical parts",
        "Chooses practical tools and architectures based on the problem being solved",
        "Designs systems with separation of concerns and clear feature boundaries",
      ],
      challengesHandled: [
        "Balancing product simplicity with backend and data complexity",
        "Planning systems that remain maintainable as requirements evolve",
        "Designing software that is both technically sound and usable by real users",
      ],
    },
  ];

  return (
    <section id="skills" className="bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Skills
        </p>

        <h2 className="mt-3 max-w-4xl text-3xl font-semibold sm:text-4xl">
          Technical strengths applied through real problem solving and practical engineering.
        </h2>

        <p className="mt-6 max-w-3xl leading-8 text-slate-300">
          Beyond listing technologies, this section highlights how Quinton applies
          his tools in real development work — from building interfaces and
          backend-connected systems to solving architectural, usability, and data-related challenges.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {skills.map((skill) => (
            <article
              key={skill.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-cyan-300">
                    {skill.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{skill.title}</h3>
                </div>

                <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
                  Practical Application
                </span>
              </div>

              <p className="mt-4 leading-8 text-slate-300">{skill.description}</p>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                    How he uses it
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                    {skill.howHeUsesIt.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                    Challenges handled
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                    {skill.challengesHandled.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}