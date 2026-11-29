"use client";

import { FlagshipProject } from "@/components/FeaturedProject";
import { projectGroups, projects } from "@/data/projects";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const flagship = projects.find((project) => project.featured);
const standaloneProjects = projects.filter(
  (project) => !project.featured && !project.group
);
const networkTools = projects.filter(
  (project) => project.group === "network-tools"
);
const networkGroup = projectGroups["network-tools"];

const labelClass =
  "font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)";

const cardClass =
  "flex h-full flex-col rounded-(--ui-radius-lg) border border-(--border) bg-(--surface) p-6 transition-colors duration-200 hover:border-(--border-hover) md:p-8";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-(--text-primary) transition-colors duration-200 hover:text-(--accent)";

export default function Projects() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".projects-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-title"
      className="section"
    >
      <div className="container">
        <div className="section-heading">
          <div className="projects-reveal">
            <p className="eyebrow">Projects</p>

            <h2 id="projects-title" className="section-title">
              Selected security projects.
            </h2>
          </div>

          <p className="section-description projects-reveal">
            Hands-on security tooling built in Python, covering monitoring and
            detection, configuration auditing, and network analysis.
          </p>
        </div>

        {flagship && (
          <div className="projects-reveal">
            <FlagshipProject project={flagship} />
          </div>
        )}

        <div className="projects-reveal mt-6 grid gap-6 md:grid-cols-2">
          {standaloneProjects.map((project) => (
            <article
              key={project.number}
              aria-labelledby={`project-${project.number}-title`}
              className={cardClass}
            >
              <div
                className={`${labelClass} flex flex-wrap items-center gap-x-3 gap-y-1`}
              >
                <span>{project.category}</span>
                {project.status && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{project.status}</span>
                  </>
                )}
              </div>

              <h3
                id={`project-${project.number}-title`}
                className="mt-4 text-xl font-semibold tracking-tight text-(--text-primary) md:text-2xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                {project.description}
              </p>

              {project.demonstrates && (
                <>
                  <p className={`${labelClass} mt-6`}>What it demonstrates</p>

                  <ul className="mt-3 space-y-2">
                    {project.demonstrates.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-(--text-secondary)"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-3 h-px w-3 shrink-0 bg-(--accent)"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <ul
                aria-label="Technology stack"
                className="mt-6 mb-7 flex flex-wrap gap-2"
              >
                {project.technologies.map((technology) => (
                  <li key={technology} className="tag">
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-x-6 border-t border-(--border) pt-3">
                <a
                  href={project.href}
                  aria-label={`Read case study: ${project.title}`}
                  className={linkClass}
                >
                  Read case study
                  <span aria-hidden="true">→</span>
                </a>

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Repository
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          ))}

          {networkTools.length > 0 && (
            <article
              aria-labelledby="network-tools-title"
              className={cardClass}
            >
              <p className={labelClass}>{networkGroup.category}</p>

              <h3
                id="network-tools-title"
                className="mt-4 text-xl font-semibold tracking-tight text-(--text-primary) md:text-2xl"
              >
                {networkGroup.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                {networkGroup.summary}
              </p>

              <p className={`${labelClass} mt-6`}>What it demonstrates</p>

              <ul className="mt-3 space-y-2">
                {networkGroup.demonstrates.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-(--text-secondary)"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-3 h-px w-3 shrink-0 bg-(--accent)"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <ul className="mt-7 divide-y divide-(--border) border-t border-(--border)">
                {networkTools.map((tool) => (
                  <li key={tool.number} className="py-5 last:pb-0">
                    <h4 className="text-base font-medium text-(--text-primary)">
                      {tool.title}
                    </h4>

                    <p className="mt-1.5 text-sm leading-6 text-(--text-secondary)">
                      {tool.description}
                    </p>

                    <ul
                      aria-label={`${tool.title} technology stack`}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {tool.technologies.map((technology) => (
                        <li key={technology} className="tag">
                          {technology}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={tool.href}
                      aria-label={`Read case study: ${tool.title}`}
                      className={`${linkClass} mt-1`}
                    >
                      Read case study
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}