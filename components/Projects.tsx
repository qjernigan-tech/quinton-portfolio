import ScreenshotGallery from "@/components/ScreenshotGallery";
import ProjectNotesSection from "@/components/ProjectNotesSection";
import {
  chamaosScreenshots,
  vibewaveScreenshots,
} from "@/data/projectGalleries";
import { vibewaveNotes, chamaosNotes } from "@/data/projectNotesData";

export default function Projects() {
  return (
    <>
      <section
        id="projects"
        className="bg-slate-950 px-6 py-16 text-white transition-colors duration-300"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Projects
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Practical software systems and ongoing engineering work.
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-300">
            These projects represent ongoing development work focused on
            building real software systems, experimenting with architecture, and
            improving practical engineering skills through iterative
            development.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* VibeWave */}
            <article className="rounded-2xl border border-cyan-400/20 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                In Progress
              </div>

              <h3 className="text-2xl font-semibold">VibeWave</h3>

              <p className="mt-4 leading-7 text-slate-300">
                VibeWave explores the idea of improving interaction between DJs
                and event audiences through a mobile-first platform focused on
                song requests, audience participation, and real-time event
                engagement.
              </p>

              <div className="mt-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                  Development focus
                </h4>

                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                  <li>
                    • Designing a clean interaction flow between audience and DJ
                  </li>
                  <li>
                    • Experimenting with event creation, booking, and live
                    engagement concepts
                  </li>
                  <li>
                    • Improving mobile usability for fast-paced entertainment
                    environments
                  </li>
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                  Current progress
                </h4>

                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                  <li>
                    • Core interface layouts and event-centered screens
                    implemented
                  </li>
                  <li>
                    • Authentication, event creation, and booking request flows
                    designed
                  </li>
                  <li>
                    • Iterating on live experience and overall product usability
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#vibewave-gallery"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Screens
                </a>

                <a
                  href="#vibewave-notes"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                >
                  Development Notes
                </a>
              </div>
            </article>

            {/* ChamaOS */}
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="mb-4 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                Current Build
              </div>

              <h3 className="text-2xl font-semibold">ChamaOS</h3>

              <p className="mt-4 leading-7 text-slate-300">
                ChamaOS is a contribution and group management system designed
                to simplify financial coordination within savings groups through
                a structured, mobile-first platform.
              </p>

              <div className="mt-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                  Architecture focus
                </h4>

                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                  <li>• Mobile frontend built with React Native</li>
                  <li>• Backend services handled through Supabase</li>
                  <li>
                    • Server-side workflows supported through modern web tooling
                  </li>
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                  Development progress
                </h4>

                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                  <li>
                    • Member onboarding and authentication workflows implemented
                  </li>
                  <li>
                    • Contribution tracking and group data structures designed
                  </li>
                  <li>
                    • Ongoing work on payment-aware backend logic and validation
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#chamaos-gallery"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Screens
                </a>

                <a
                  href="#chamaos-notes"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                >
                  System Overview
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <ScreenshotGallery
        id="vibewave-gallery"
        eyebrow="Product Gallery"
        heading="Screens that bring the live event experience into focus"
        intro="This gallery highlights the core user flow in VibeWave, from access and event discovery to booking, event creation, and live interaction."
        screenshots={vibewaveScreenshots}
      />

      <ProjectNotesSection
        id="vibewave-notes"
        heading="How the product is being designed and built"
        intro="These notes highlight the design thinking, technical direction, and product decisions shaping VibeWave as it evolves into a more interactive platform for DJs and event audiences."
        highlights={vibewaveNotes}
        status={{
          label: "Project Status",
          text: "Work in progress — currently showcasing interface direction, user flow thinking, and live implementation progress.",
        }}
      />

      <ScreenshotGallery
        id="chamaos-gallery"
        eyebrow="System Gallery"
        heading="Screens that show how ChamaOS supports structured group coordination"
        intro="This gallery presents the core user journey in ChamaOS, from onboarding and joining a group to managing members and tracking contributions."
        screenshots={chamaosScreenshots}
      />

      <ProjectNotesSection
        id="chamaos-notes"
        heading="How the system is structured and evolving"
        intro="These notes outline the product thinking, system direction, and implementation progress behind ChamaOS as it develops into a more reliable platform for savings group coordination."
        highlights={chamaosNotes}
        status={{
          label: "System Status",
          text: "Active build — core member, authentication, and contribution workflows are in place, with continued refinement on backend logic and operational reliability.",
        }}
      />
    </>
  );
}