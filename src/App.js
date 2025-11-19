import React from "react";
import { motion } from "framer-motion";

const SectionTitle = ({ label }) => (
  <h2 className="text-sm font-semibold tracking-[0.2em] text-sky-500 uppercase mb-2">
    {label}
  </h2>
);

const CaseTag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
    {children}
  </span>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Top nav */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-sky-400 uppercase">
              UX Portfolio
            </p>
            <h1 className="text-xl font-semibold">Syam Kumar Nelakuduru</h1>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#work" className="hover:text-sky-400">
              Work
            </a>
            <a href="#process" className="hover:text-sky-400">
              Process
            </a>
            <a href="#experience" className="hover:text-sky-400">
              Experience
            </a>
            <a href="#about" className="hover:text-sky-400">
              About
            </a>
            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-10 lg:flex-row">
        {/* Left column – hero + quick info */}
        <div className="w-full space-y-10 lg:w-2/5 lg:sticky lg:top-10 self-start">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <SectionTitle label="About" />
            <h2 className="text-3xl font-semibold md:text-4xl">
              Designing joyful, reliable experiences for complex workflows.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              User Experience Designer with a Master’s in Computer Science,
              focusing on end-to-end UX for web applications. I enjoy making
              dense, data-heavy tools feel intuitive, approachable, and fast.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <CaseTag>UX &amp; UI Design</CaseTag>
              <CaseTag>User Research</CaseTag>
              <CaseTag>Information Architecture</CaseTag>
              <CaseTag>Prototyping</CaseTag>
            </div>
          </motion.section>

          <section className="space-y-4">
            <SectionTitle label="Highlights" />
            <div className="space-y-3 text-sm text-slate-200">
              <p>🎓 Master’s in Computer Science – Lewis University (2025)</p>
              <p>🧪 Experience with user flows, mockups, and interactive prototypes (Figma).</p>
              <p>🧩 Comfortable working closely with engineers in Agile teams.</p>
              <p>🏅 3rd Place – IoT Hackathon, Madblocks Technologies.</p>
            </div>
          </section>

          <section className="space-y-3" id="process">
            <SectionTitle label="Process" />
            <div className="space-y-3 text-sm text-slate-200">
              <p>
                I follow an iterative, user-centred process that maps well to
                Epic’s expectations:
              </p>
              <ol className="list-decimal space-y-1 pl-4 text-slate-300">
                <li>Understand – talk to users, map workflows, clarify constraints.</li>
                <li>Frame – define information architecture and key scenarios.</li>
                <li>Explore – sketch, wireframe, prototype multiple options.</li>
                <li>Validate – test flows, refine interaction and visual details.</li>
                <li>Deliver – collaborate with devs, support implementation.</li>
              </ol>
            </div>
          </section>
        </div>

        {/* Right column – work & details */}
        <div className="w-full space-y-10 lg:w-3/5">
          {/* Projects / Case studies */}
          <section id="work" className="space-y-6">
            <SectionTitle label="Selected Work" />
            <div className="space-y-6">
              {/* Gym Assistant case */}
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">
                    Gym-Assistant Web Application
                  </h3>
                  <CaseTag>Productivity &amp; Fitness</CaseTag>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                  UX &amp; UI Lead · Figma · React · Responsive Web
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-200">
                  <div>
                    <p className="font-semibold mb-1">Problem</p>
                    <p className="text-slate-300">
                      Trainers, members, and admins had fragmented tools for
                      workouts, schedules, and progress, leading to confusion and
                      duplicated work.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Outcome</p>
                    <p className="text-slate-300">
                      Unified dashboard with role-based access and clearer
                      navigation. Interfaces were validated through feedback
                      sessions and iterated for clarity and speed.
                    </p>
                  </div>
                </div>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  <li>
                    Designed end-to-end UX: user flows, wireframes, low &amp;
                    high-fidelity mockups, and interactive prototypes in Figma.
                  </li>
                  <li>
                    Refined information architecture to separate trainer, member,
                    and admin tasks while keeping the UI consistent.
                  </li>
                  <li>
                    Partnered with developers to support implementation and ensure
                    the final build matched the intended experience.
                  </li>
                </ul>
              </article>

              {/* Restaurant case */}
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">
                    Restaurant Online Ordering Management
                  </h3>
                  <CaseTag>Ordering &amp; Operations</CaseTag>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                  UX Designer · Figma · Web App
                </p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  <li>
                    Mapped customer and restaurant workflows from browsing to
                    order completion and back-office updates.
                  </li>
                  <li>
                    Designed mobile-first screens for menu browsing, cart, and
                    order tracking, using hierarchy and spacing to reduce noise.
                  </li>
                  <li>
                    Ensured visual consistency and accessibility across views.
                  </li>
                </ul>
              </article>

              {/* Expense Tracker */}
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">
                    Expense Tracker Web Application
                  </h3>
                  <CaseTag>Data Visualization</CaseTag>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                  Product &amp; UX Designer · Figma · React · Chart.js
                </p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  <li>
                    Designed flows for adding, editing, and categorizing expenses
                    with minimal friction.
                  </li>
                  <li>
                    Created dashboards emphasizing readability, clear groupings,
                    and approachable charts.
                  </li>
                  <li>
                    Focused on progressive disclosure so users can start simple
                    and explore more detail as needed.
                  </li>
                </ul>
              </article>

              {/* Attendance System */}
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">
                    Employee Attendance Management System
                  </h3>
                  <CaseTag>Internal Tools</CaseTag>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                  UX Designer · Figma · React · Firebase
                </p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  <li>
                    Defined information hierarchy for role-based dashboards,
                    separating employee and admin needs.
                  </li>
                  <li>
                    Designed table layouts and filters to make large sets of
                    attendance data scannable and actionable.
                  </li>
                  <li>
                    Considered real-time updates from Firebase to keep the UI
                    predictable for users.
                  </li>
                </ul>
              </article>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="space-y-3">
            <SectionTitle label="Experience" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-200">
              <h3 className="text-lg font-semibold">
                Software Engineer Intern — Wipro Technologies Ltd
              </h3>
              <p className="text-slate-400 mb-2">Mar 2022 – May 2022</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Collaborated with cross-functional teams to refine UI components
                  and improve overall usability.
                </li>
                <li>
                  Participated in design and code reviews to maintain layout clarity
                  and interaction consistency.
                </li>
                <li>
                  Supported implementation of front-end features with attention to
                  responsive behavior and accessibility.
                </li>
              </ul>
            </div>
          </section>

          {/* About + Education */}
          <section id="about" className="space-y-3">
            <SectionTitle label="Education" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-200">
              <p>
                <span className="font-semibold">
                  Master’s Degree in Computer Science
                </span>{" "}
                — Lewis University, Illinois (2025)
              </p>
              <p className="mt-2">
                <span className="font-semibold">
                  Bachelor’s Degree in Electrical and Electronics Engineering
                </span>{" "}
                — JNTU Kakinada, India (2022)
              </p>
            </div>
          </section>

          {/* Accomplishments & Contact */}
          <section className="space-y-3">
            <SectionTitle label="Accomplishments" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-200">
              <ul className="list-disc space-y-1 pl-5">
                <li>3rd Place — IoT Hackathon, Madblocks Technologies</li>
                <li>Certification — Getting Started with Python (Udemy)</li>
                <li>Library Coordinator — Lewis University</li>
              </ul>
            </div>
          </section>

          <section id="contact" className="space-y-2 mb-10">
            <SectionTitle label="Contact" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-200">
              <p>Email: syamkumarnelakuduru25@gmail.com</p>
              <p>Location: Aurora, Illinois</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
