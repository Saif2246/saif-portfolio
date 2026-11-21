"use client";

import { skillGroups } from "@/data/skills";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Skills() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".skills-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section"
    >
      <div className="container">
        <div className="section-heading">
          <div className="skills-reveal">
            <p className="eyebrow">06 / Skills</p>

            <h2 className="section-title">
              Technical capabilities built around security.
            </h2>
          </div>

          <p className="section-description skills-reveal">
            A focused set of technical skills spanning programming, security,
            infrastructure, cloud security, GRC, and AI-assisted security
            engineering.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 skills-reveal">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="group rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-(--border-hover) hover:bg-(--surface-hover) active:translate-y-0 active:border-(--border-hover) active:bg-(--surface-hover) motion-reduce:transition-none"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight text-(--text-primary)">
                  {group.title}
                </h3>

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-(--border-hover) transition-all duration-300 group-hover:w-12 group-hover:bg-(--accent) group-active:w-12 group-active:bg-(--accent)"
                />
              </div>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
