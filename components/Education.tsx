"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Education() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".education-reveal",
  });

  return (
    <section ref={sectionRef} id="education" className="section">
      <div className="container">
        <div className="section-heading">
          <div className="education-reveal">
            <p className="eyebrow">07 / Education</p>

            <h2 className="section-title">
              Building the foundation for a career in security.
            </h2>
          </div>

          <p className="section-description education-reveal">
            My academic work is focused on developing strong foundations in
            information technology while moving toward cloud security and GRC.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] education-reveal">
          <article className="rounded-2xl border border-(--border) bg-(--surface) p-7 transition-all duration-300 hover:border-(--border-hover) hover:bg-(--surface-hover) active:border-(--border-hover) active:bg-(--surface-hover) motion-reduce:transition-none md:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-(--accent)">
                  2024 — 2028
                </p>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-(--text-primary)">
                  BS Information Technology
                </h3>

                <p className="mt-2 text-sm text-(--text-secondary)">
                  University of Layyah
                </p>
              </div>

              <span className="w-fit rounded-full border border-(--border) px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-(--text-muted)">
                Undergraduate
              </span>
            </div>

            <div className="mt-8 border-t border-(--border) pt-7">
              <p className="text-sm leading-7 text-(--text-secondary)">
                Developing a broad technical foundation across programming,
                computer networks, algorithms, databases, systems, and
                information technology, with a growing specialization toward
                cloud security and GRC.
              </p>
            </div>
          </article>

          <aside className="rounded-2xl border border-(--border) bg-(--surface-muted) p-7 transition-all duration-300 hover:border-(--border-hover) hover:bg-(--surface-hover) active:border-(--border-hover) active:bg-(--surface-hover) motion-reduce:transition-none md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-(--accent)">
              Current Direction
            </p>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-(--text-primary)">
              Cloud Security & GRC
            </h3>

            <p className="mt-4 text-sm leading-7 text-(--text-secondary)">
              Building practical experience around secure cloud architecture,
              security operations, governance, risk, controls, and
              evidence-driven security engineering.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Security Engineering",
                "Cloud Security",
                "Governance & Risk",
                "Security Operations",
              ].map((focus) => (
                <div
                  key={focus}
                  className="flex items-center gap-3 text-sm text-(--text-secondary) transition-colors duration-200 active:text-(--accent)"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                  {focus}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
