"use client";

import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <ThemeToggle />

      <div className="container mx-auto px-0 py-10 max-w-6xl">
        <div className="resume-shell dark:border-slate-800">
          <div className="resume-pad">
            {/* Header Section */}
            <header className="mb-12 text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <svg
                  className="w-4 h-4 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 font-mono">
                  {"<"}Senior Frontend Engineer{" />"}
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 dark:from-blue-400 dark:via-cyan-400 dark:to-blue-500 bg-clip-text text-transparent animate-fade-in tracking-tight">
                <span className="text-slate-400 dark:text-slate-500">
                  const{" "}
                </span>
                <span className="text-blue-600 dark:text-blue-400">
                  engineer
                </span>
                <span className="text-slate-400 dark:text-slate-500"> = </span>
                <span className="font-mono text-4xl md:text-5xl font-medium">
                  "HASSAN RAZA"
                </span>
              </h1>

              <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-300 mb-5 font-light max-w-3xl mx-auto leading-relaxed">
                <span className="text-slate-400 dark:text-slate-500">//</span> I
                build data-intensive, high-performance interfaces that scale
                with complex business workflows.
              </p>
              <p className="text-base md:text-xl text-slate-700 dark:text-slate-300 mb-6 font-light max-w-3xl mx-auto leading-relaxed">
                8+ years crafting production-grade React and TypeScript
                applications — from advertiser dashboards at Walmart Global Tech
                to logistics platforms and consumer super apps. Specialized in
                state management architecture, secure API integration, and
                accessible component systems.
              </p>
              <p className="text-base md:text-xl text-slate-700 dark:text-slate-300 mb-8 font-light max-w-3xl mx-auto leading-relaxed">
                Open to{" "}
                <strong className="text-brand">
                  Senior Frontend Engineer, Staff Engineer, and Lead Frontend
                  roles — India or International
                </strong>
              </p>

              {/* Download PDF CTA */}
              <div className="mb-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="/hassan_raza_cv.pdf"
                  download
                  className="btn-primary px-6 py-3 border-2 border-brand"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span>Download CV</span>
                </a>

                <a
                  href="mailto:hassan.raja07@gmail.com?subject=Senior%20Frontend%20Role%20-%20Intro"
                  className="btn-secondary px-6 py-3 text-slate-900 dark:text-slate-100 dark:border-slate-800"
                >
                  <svg
                    className="w-5 h-5 text-brand"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Contact</span>
                </a>
              </div>

              <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-slate-600 dark:text-slate-400 text-sm">
                <div className="flex items-center gap-2 px-4 py-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>Bengaluru, India</span>
                </div>

                <a
                  href="tel:+917836049914"
                  className="flex items-center gap-2 px-4 py-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-brand hover:opacity-90 transition-colors ring-brand"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+91 7836049914</span>
                </a>

                <a
                  href="mailto:hassan.raja07@gmail.com"
                  className="flex items-center gap-2 px-4 py-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-brand hover:opacity-90 transition-colors ring-brand"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Email</span>
                </a>

                <div className="flex gap-2">
                  <a
                    href="https://linkedin.com/in/hassan-raza786"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="p-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-brand hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors w-10 flex items-center justify-center ring-brand"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  <a
                    href="https://github.com/codeAesthetic"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="p-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors w-10 flex items-center justify-center ring-brand"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {[
                  "Performance-first",
                  "State architecture",
                  "Accessible UIs",
                  "Microservices integration",
                  "Mentorship",
                  "Enterprise scale"
                ].map((tag, idx) => {
                  const accents = [
                    "var(--brand-blue)",
                    "var(--brand-cyan)",
                    "var(--brand-purple)",
                    "var(--brand-amber)"
                  ];
                  const a = accents[idx % accents.length];
                  return (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full border text-xs font-semibold"
                      style={{
                        color: `light-dark(#334155, ${a})`,
                        borderColor: `color-mix(in srgb, ${a} 55%, var(--border))`,
                        background: `light-dark(color-mix(in srgb, ${a} 12%, var(--surface-solid)), transparent)`
                      }}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </header>

            {/* Section nav */}
            <nav
              aria-label="Page sections"
              className="mb-10 flex flex-wrap gap-2 text-sm"
            >
              {[
                { href: "#summary", label: "Summary" },
                { href: "#expertise", label: "Expertise" },
                { href: "#achievements", label: "Achievements" },
                { href: "#projects", label: "Projects" },
                { href: "#experience", label: "Experience" }
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors ring-brand"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div id="content" className="resume-grid scroll-mt-24">
              {/* Main Content */}
              <div className="resume-main">
                {/* Professional Summary */}
                <section id="summary" className="section-block">
                  <div className="section-head">
                    <h2 className="section-title text-slate-900 dark:text-slate-100">
                      Professional Summary
                    </h2>
                    <span className="section-label">Overview</span>
                  </div>
                  <div className="mt-4 hairline dark:bg-slate-800" />
                  <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-base md:text-lg mt-6">
                    <p>
                      I'm a Senior Frontend Engineer with{" "}
                      <strong className="text-brand">8+ years</strong> of
                      experience building scalable, high-performance web
                      applications using React.js, TypeScript, Redux, and
                      Zustand. I specialize in data-intensive interfaces and
                      API-driven applications for complex business workflows —
                      most recently at Walmart Global Tech, where I built
                      advertiser tooling used across enterprise-grade campaigns.
                    </p>
                    <p>
                      I bring strong experience integrating microservice-based
                      backend systems and secure APIs, with a focus on
                      performance, security, and maintainable frontend
                      architecture. I'm comfortable leading architectural
                      decisions, mentoring teams, and shipping features that
                      hold up under real-world scale.
                    </p>
                  </div>
                </section>

                {/* Working Style */}
                <section className="section-divider">
                  <div className="section-head">
                    <h2 className="section-title text-slate-900 dark:text-slate-100">
                      How I work
                    </h2>
                    <span className="section-label">Principles</span>
                  </div>
                  <div className="mt-4 hairline dark:bg-slate-800" />

                  <div className="grid gap-4 md:grid-cols-2 mt-6">
                    {[
                      {
                        title: "Performance is non-negotiable",
                        desc: "Lighthouse 95+, code splitting, memoization, and bundle optimization are baselines, not afterthoughts."
                      },
                      {
                        title: "Architecture before features",
                        desc: "Scalable state management patterns and reusable component abstractions reduce tech debt across the whole team."
                      },
                      {
                        title: "Security-conscious integration",
                        desc: "Authentication, RBAC, and safe API patterns are part of the frontend contract, not just the backend's job."
                      },
                      {
                        title: "Accessible by default",
                        desc: "ARIA compliance and WCAG 2.1 standards ship with every component, not bolted on at the end."
                      }
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="p-5 border dark:border-slate-800"
                      >
                        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-5 border dark:border-slate-800">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                      principles.ts
                    </p>
                    <div className="font-mono text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      <div>
                        <span className="text-slate-400 dark:text-slate-500">
                          export const
                        </span>{" "}
                        <span className="text-brand">principles</span>{" "}
                        <span className="text-slate-400 dark:text-slate-500">
                          =
                        </span>{" "}
                        {"{"}
                      </div>
                      <div className="pl-4">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">
                            performance
                          </span>
                          :{" "}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            'measurable'
                          </span>
                          ,
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">
                            components
                          </span>
                          :{" "}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            'reusable'
                          </span>
                          ,
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">
                            state
                          </span>
                          :{" "}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            'predictable'
                          </span>
                          ,
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">
                            interfaces
                          </span>
                          :{" "}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            'accessible'
                          </span>
                          ,
                        </div>
                      </div>
                      <div>{"}"}</div>
                    </div>
                  </div>
                </section>

                {/* Core Expertise */}
                <section id="expertise" className="section-divider">
                  <div className="section-head">
                    <h2 className="section-title text-slate-900 dark:text-slate-100">
                      Core Expertise
                    </h2>
                    <span className="section-label">Strengths</span>
                  </div>
                  <div className="mt-4 hairline dark:bg-slate-800 mb-6" />
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="16 18 22 12 16 6" />
                            <polyline points="8 6 2 12 8 18" />
                          </svg>
                        ),
                        title: "React & TypeScript",
                        desc: "Production-grade React.js and TypeScript applications with a strong emphasis on type safety, reusable abstractions, and long-term maintainability."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <path d="M3 9h18" />
                            <path d="M9 20V9" />
                          </svg>
                        ),
                        title: "State Management Architecture",
                        desc: "Scalable patterns with Redux Toolkit, Redux Saga/Thunk, Zustand, and Context API — chosen per project complexity to keep data flow predictable across large teams."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 3v4" />
                            <path d="M5.64 5.64l2.83 2.83" />
                            <path d="M3 12h4" />
                            <path d="M5.64 18.36l2.83-2.83" />
                            <path d="M12 17l4-4" />
                            <circle cx="12" cy="12" r="7" />
                          </svg>
                        ),
                        title: "Performance Optimization",
                        desc: "Code splitting, memoization, lazy loading, and bundle optimization — consistently hitting Lighthouse scores above 95 on data-heavy dashboards and logistics apps."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <path d="M8 8h8" />
                            <path d="M8 12h5" />
                            <path d="M8 16h3" />
                          </svg>
                        ),
                        title: "Component Systems & Design",
                        desc: "Building ARIA-compliant, reusable UI component libraries adopted across multiple teams — reducing development effort and enforcing visual consistency at scale."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M8 8L4 12l4 4" />
                            <path d="M16 8l4 4-4 4" />
                            <path d="M10 19l4-14" />
                          </svg>
                        ),
                        title: "API & Microservices Integration",
                        desc: "REST APIs, WebSockets, and microservice-based backend systems — including authentication, authorization, and RBAC for enterprise applications."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="7" cy="7" r="3" />
                            <circle cx="17" cy="7" r="3" />
                            <circle cx="12" cy="17" r="3" />
                            <path d="M9.5 9.5l1.5 4" />
                            <path d="M14.5 9.5l-1.5 4" />
                          </svg>
                        ),
                        title: "Accessibility (WCAG 2.1)",
                        desc: "ARIA-compliant components with keyboard navigation, semantic HTML, and screen reader support baked in from the start — not retrofitted."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
                            <path d="M12 8v8" />
                            <path d="M8.5 11.5H12h3.5" />
                          </svg>
                        ),
                        title: "Technical Leadership",
                        desc: "Frontend architecture discussions, code reviews, mentoring junior engineers, and driving best practices that improve team-wide quality and delivery speed."
                      },
                      {
                        icon: (
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="5" y="2" width="14" height="20" rx="2" />
                            <path d="M9 7h6" />
                            <path d="M9 11h6" />
                            <path d="M9 15h4" />
                          </svg>
                        ),
                        title: "Testing & Quality",
                        desc: "Jest, React Testing Library, and Vitest for unit and integration coverage — paired with CI/CD pipelines and code review practices that keep regressions out of production."
                      }
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="p-5 border dark:border-slate-800"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="min-w-10 h-10 rounded-full border dark:border-slate-800 flex items-center justify-center text-purple-brand">
                            {item.icon}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Selected Achievements */}
                <section id="achievements" className="section-divider">
                  <div className="section-head">
                    <h2 className="section-title text-slate-900 dark:text-slate-100">
                      Selected Achievements
                    </h2>
                    <span className="section-label">Impact</span>
                  </div>
                  <div className="mt-4 hairline dark:bg-slate-800 mb-6" />
                  <div className="grid gap-4">
                    {[
                      {
                        title: "Bravo Award — Walmart Global Tech",
                        desc: "Recognised for outstanding engineering contributions on the DSP advertiser platform",
                        tone: "from-[var(--brand-blue)] to-[var(--brand-cyan)]"
                      },
                      {
                        title: "~20% application performance improvement",
                        desc: "Rendering optimization, efficient state patterns, and component-level tuning on enterprise campaign dashboards at Walmart",
                        tone: "from-[var(--brand-purple)] to-[var(--brand-blue)]"
                      },
                      {
                        title: "30% reduction in development effort",
                        desc: "Reusable, ARIA-compliant UI components adopted across multiple Walmart teams, cutting redundant build time significantly",
                        tone: "from-[var(--brand-cyan)] to-[var(--brand-blue)]"
                      },
                      {
                        title: "25% faster page loads at Shipsy",
                        desc: "Resolved React rendering bottlenecks in data-heavy logistics dashboards; achieved Lighthouse scores above 95",
                        tone: "from-[var(--brand-amber)] to-[var(--brand-purple)]"
                      },
                      {
                        title: "78% codebase reduction at Dew Solutions",
                        desc: "Re-architected bill payment system into a reusable component structure, slashing complexity and maintenance overhead",
                        tone: "from-[var(--brand-cyan)] to-[var(--brand-amber)]"
                      },
                      {
                        title: "50% faster feature development",
                        desc: "Reduced time-to-ship for new payment categories through modular architecture and shared component patterns",
                        tone: "from-[var(--brand-blue)] to-[var(--brand-purple)]"
                      }
                    ].map((a) => (
                      <div
                        key={a.title}
                        className="p-4 border"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                              {a.title}
                            </p>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {a.desc}
                            </p>
                          </div>
                          <span
                            className={`h-8 w-8 shrink-0 rounded-full bg-gradient-to-br ${a.tone} opacity-90`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Key Projects */}
                <section id="projects" className="section-divider">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-accent text-lg">//</span>
                      <div
                        className="w-1 h-8"
                        style={{ background: "var(--brand-cyan)" }}
                      ></div>
                    </div>
                    <h2 className="section-title text-slate-800 dark:text-slate-200">
                      Key Projects
                    </h2>
                  </div>

                  <div className="grid gap-4">
                    {[
                      {
                        title: "DSP Advertiser Platform — Walmart Global Tech",
                        stack:
                          "React • TypeScript • Redux Toolkit • REST APIs • RBAC",
                        bullets: [
                          "Built scalable React/TypeScript applications for advertiser workflows, campaign management, and reporting dashboards used enterprise-wide",
                          "Integrated secure REST APIs with authentication, authorization, and role-based access control for high-stakes business operations",
                          "Designed reusable, ARIA-compliant UI components adopted across multiple teams, reducing development effort by 30%",
                          "Led frontend architecture discussions and established state management patterns using Redux Toolkit and Zustand"
                        ]
                      },
                      {
                        title: "EXIM Logistics Platform — Shipsy",
                        stack:
                          "React • Preact • REST APIs • Microservices • Chrome Extension",
                        bullets: [
                          "Reduced page load time by 25% in data-heavy logistics dashboards by identifying and eliminating React rendering bottlenecks",
                          "Achieved Lighthouse scores above 95 through code splitting, memoization, and bundle optimization",
                          "Built a Chrome extension tracking module using Preact, consuming REST APIs and microservices for real-time cargo visibility across 30+ countries"
                        ]
                      },
                      {
                        title: "Tata Neu Super App — Dew Solutions",
                        stack: "React • PWA • Component Architecture",
                        bullets: [
                          "Re-architected the bill payment system into a reusable component structure, reducing the codebase by 78%",
                          "Cut development time for adding new payment categories by 50% through modular architecture",
                          "Built a consumer-facing Progressive Web Application for bill payments, mobile recharges, and digital transactions"
                        ]
                      },
                      {
                        title: "Juntos — Co-watch Video App",
                        stack:
                          "Socket.IO • YouTube API • Webpack • Babel • CI/CD",
                        bullets: [
                          "Built synchronized video playback and real-time chat using Socket.IO and YouTube API with modular class-based frontend architecture",
                          "Used Webpack, Babel, and CI/CD pipelines to streamline deployments and maintain build reliability"
                        ]
                      },
                      {
                        title: "JD Academy — E-learning Mobile App",
                        stack: "React Native • Native Base UI • SQLite",
                        bullets: [
                          "Built video player, quiz, and notes modules from scratch using React Native and Native Base UI for Android and iOS",
                          "Improved maintainability through modular component architecture and implemented auto OTP read with smooth animations"
                        ]
                      }
                    ].map((project) => (
                      <article
                        key={project.title}
                        className="p-5 border dark:border-slate-800"
                      >
                        <div className="flex flex-col md:items-start md:justify-between gap-2 mb-3">
                          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                            {project.title}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {project.stack}
                          </p>
                        </div>
                        <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                          {project.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-3">
                              <span className="text-accent">▸</span>
                              <span className="leading-relaxed">{b}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>

                {/* Work Experience */}
                <section id="experience" className="section-divider">
                  <div className="section-head">
                    <h2 className="section-title text-slate-900 dark:text-slate-100">
                      Professional Experience
                    </h2>
                    <span className="section-label">Timeline</span>
                  </div>
                  <div className="mt-4 hairline dark:bg-slate-800 mb-6" />
                  <div className="space-y-8">
                    {/* Walmart */}
                    <div
                      className="relative pl-8 border-l-2"
                      style={{
                        borderColor:
                          "color-mix(in srgb, var(--brand-blue) 65%, transparent)"
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-0 h-3.5 w-3.5 rounded-full"
                        style={{ background: "var(--brand-blue)" }}
                      ></div>
                      <div className="flex flex-col mb-3">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                          Software Engineer III
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span>Oct 2021 — Present</span>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-brand mb-4">
                        Walmart Global Tech, Bengaluru
                      </p>
                      <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                        {[
                          "Developed scalable React and TypeScript applications for advertiser workflows, campaign management, and reporting dashboards",
                          "Integrated secure REST APIs with authentication, authorization, and RBAC to support enterprise-grade business operations",
                          "Improved application performance by ~20% through rendering optimization, efficient state management patterns, and component-level tuning",
                          "Designed reusable, ARIA-compliant UI components adopted across multiple teams, reducing development effort by 30%",
                          "Led frontend architecture discussions and established scalable state management patterns using Redux Toolkit and Zustand",
                          "Collaborated closely with backend teams to integrate microservice-based systems and deliver reliable, API-driven user experiences",
                          "Conducted code reviews, mentored junior engineers, and promoted frontend engineering best practices across the team"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-brand">▸</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Shipsy */}
                    <div
                      className="relative pl-8 border-l-2"
                      style={{
                        borderColor:
                          "color-mix(in srgb, var(--brand-blue) 65%, transparent)"
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-0 h-3.5 w-3.5 rounded-full"
                        style={{ background: "var(--brand-blue)" }}
                      ></div>
                      <div className="flex flex-col mb-3">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                          Software Engineer L2
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span>Jan 2021 — Oct 2021</span>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-brand mb-4">
                        Shipsy, Gurugram
                      </p>
                      <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                        {[
                          "Reduced page load time by 25% in data-heavy logistics dashboards by identifying and resolving React rendering bottlenecks",
                          "Optimized frontend performance through code splitting, memoization, and bundle optimization, achieving Lighthouse scores above 95",
                          "Built Chrome extension tracking module using Preact, consuming REST APIs and microservices for real-time cargo tracking across 30+ countries"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-brand">▸</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dew Solutions */}
                    <div
                      className="relative pl-8 border-l-2"
                      style={{
                        borderColor:
                          "color-mix(in srgb, var(--brand-blue) 65%, transparent)"
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-0 h-3.5 w-3.5 rounded-full"
                        style={{ background: "var(--brand-blue)" }}
                      ></div>
                      <div className="flex flex-col mb-3">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                          Software Engineer
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span>Feb 2020 — Dec 2020</span>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-brand mb-4">
                        Dew Solutions, Gurugram
                      </p>
                      <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                        {[
                          "Re-architected bill payment system into reusable component architecture, reducing codebase by 78%",
                          "Reduced development time by 50% for adding new payment categories through modular component design",
                          "Built consumer-facing PWA for Tata Neu — bill payments, mobile recharges, and digital transactions"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-brand">▸</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Daffodil */}
                    <div
                      className="relative pl-8 border-l-2"
                      style={{
                        borderColor:
                          "color-mix(in srgb, var(--brand-blue) 65%, transparent)"
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-0 h-3.5 w-3.5 rounded-full"
                        style={{ background: "var(--brand-blue)" }}
                      ></div>
                      <div className="flex flex-col mb-3">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                          Associate IT
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span>Mar 2018 — Feb 2020</span>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-brand mb-4">
                        Daffodil Software, Gurugram
                      </p>
                      <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                        {[
                          "Built responsive, cross-browser web applications using JavaScript (ES6+), HTML5, and CSS3",
                          "Created schema-driven dynamic table components reducing redundant JSX and improving UI reuse",
                          "Integrated frontend systems with secure backend services and RESTful APIs",
                          "Mentored junior developers and conducted technical code reviews"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-brand">▸</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="resume-side md:sticky md:top-24 self-start side-rail">
                {/* Skills */}
                <section id="skills" className="section-divider">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-accent text-sm">//</span>
                      <div
                        className="w-1 h-6"
                        style={{ background: "var(--brand-cyan)" }}
                      ></div>
                    </div>
                    <h2 className="section-title text-slate-800 dark:text-slate-200">
                      Skills
                    </h2>
                  </div>
                  <div className="space-y-5">
                    <div style={{ ["--cat" as any]: "var(--brand-blue)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Frontend
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "React.js",
                          "React Native",
                          "TypeScript",
                          "JavaScript (ES6+)",
                          "Preact",
                          "HTML5",
                          "CSS3"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-cyan)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        State Management
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Redux Toolkit",
                          "Redux Thunk",
                          "Redux Saga",
                          "Zustand",
                          "Context API",
                          "React Router"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-purple)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Styling & UI
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Tailwind CSS",
                          "Styled Components",
                          "Bootstrap",
                          "Ant Design",
                          "Native Base UI",
                          "Storybook",
                          "Chart.js",
                          "Responsive Design",
                          "WCAG 2.1",
                          "ARIA Accessibility"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-amber)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Backend & APIs
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Node.js",
                          "Express.js",
                          "REST APIs",
                          "Axios",
                          "TanStack Query",
                          "Firebase",
                          "Socket.IO",
                          "WebSockets",
                          "Microservices"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-cyan)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Testing & Quality
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Jest",
                          "React Testing Library",
                          "Vitest",
                          "Code Reviews"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-purple)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Build & DevOps
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Webpack",
                          "Babel",
                          "Vite",
                          "GitHub Actions",
                          "CI/CD",
                          "Git"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ ["--cat" as any]: "var(--brand-blue)" }}>
                      <h3
                        className="font-semibold mb-3 text-sm uppercase tracking-wide"
                        style={{ color: "var(--cat)" }}
                      >
                        Tools & Workflow
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Jira",
                          "Figma",
                          "Cursor",
                          "Claude Code",
                          "Agile/Scrum"
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="chip text-slate-700 dark:text-[var(--cat)]"
                            style={{
                              borderColor:
                                "color-mix(in srgb, var(--cat) 55%, var(--border))",
                              background:
                                "light-dark(color-mix(in srgb, var(--cat) 12%, var(--surface-solid)), transparent)"
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Education */}
                <section id="education" className="section-divider">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-brand text-sm">//</span>
                      <div
                        className="w-1 h-6"
                        style={{ background: "var(--brand-purple)" }}
                      ></div>
                    </div>
                    <h2 className="section-title text-slate-800 dark:text-slate-200">
                      Education
                    </h2>
                  </div>
                  <div className="space-y-2">
                    <div className="p-4 border dark:border-slate-800">
                      <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">
                        B.Tech — Computer Science Engineering
                      </h3>
                      <p className="text-purple-brand font-medium">
                        Galgotias University
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        2014 — 2018
                      </p>
                    </div>
                  </div>
                </section>

                {/* Certifications */}
                <section className="section-divider">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-accent text-sm">//</span>
                      <div
                        className="w-1 h-6"
                        style={{ background: "var(--brand-cyan)" }}
                      ></div>
                    </div>
                    <h2 className="section-title text-slate-800 dark:text-slate-200">
                      Certifications
                    </h2>
                  </div>
                  <div className="space-y-2">
                    {[
                      "Frontend Developer (React)",
                      "JavaScript Algorithms & Data Structures",
                      "JavaScript (Intermediate)",
                      "Problem Solving (Intermediate)"
                    ].map((cert) => (
                      <div
                        key={cert}
                        className="flex items-start gap-3 p-3 border dark:border-slate-800"
                      >
                        <span className="text-brand mt-0.5">▸</span>
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Quick Summary */}
                <section className="section-divider">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-warm text-sm">//</span>
                      <div
                        className="w-1 h-6"
                        style={{ background: "var(--brand-amber)" }}
                      ></div>
                    </div>
                    <h2 className="section-title text-slate-800 dark:text-slate-200">
                      Highlights
                    </h2>
                  </div>
                  <div className="grid gap-3">
                    {[
                      { k: "Experience", v: "8+ years" },
                      { k: "Current", v: "Software Engineer III @ Walmart" },
                      { k: "Impact", v: "20–78% measurable improvements" },
                      {
                        k: "Specialty",
                        v: "State management, performance, enterprise UIs"
                      }
                    ].map((item) => (
                      <div
                        key={item.k}
                        className="flex flex-col gap-1 p-3 border dark:border-slate-800"
                      >
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {item.k}
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {item.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </aside>
            </div>

            {/* Footer */}
            <footer className="mt-16 text-center text-slate-500 dark:text-slate-400">
              <p className="text-xs">
                &copy; {new Date().getFullYear()} Hassan Raza
                <br />
                Senior Frontend Engineer / React • TypeScript • Redux
              </p>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
