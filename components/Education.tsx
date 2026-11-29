"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Education() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".education-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-labelledby="education-title"
      className="section"
    >
      <div className="container">
        <div className="section-header education-reveal">
          <p className="eyebrow">Education</p>

          <h2 id="education-title" className="section-title">
            Academic background.
          </h2>
        </div>

        <article
          aria-labelledby="education-degree"
          className="education-reveal max-w-4xl rounded-(--ui-radius-lg) border border-(--border) bg-(--surface) p-7 md:p-9"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)">
                Undergraduate
              </p>

              <h3
                id="education-degree"
                className="mt-3 text-2xl font-semibold tracking-tight text-(--text-primary)"
              >
                BS Information Technology
              </h3>

              <p className="mt-2 text-sm text-(--text-secondary)">
                University of Layyah
              </p>
            </div>

            <p className="w-fit rounded-md border border-(--border) px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-(--text-secondary)">
              Currently pursuing
            </p>
          </div>

          <p className="mt-7 border-t border-(--border) pt-6 text-sm leading-7 text-(--text-secondary)">
            Building a broad technical foundation across programming, computer
            networks, algorithms, databases, and systems.
          </p>
        </article>
      </div>
    </section>
  );
}