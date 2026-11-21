"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const securityAreas = [
  {
    number: "01",
    title: "Cloud Security",
    description:
      "Designing security-focused cloud environments with attention to identity, access control, monitoring, and defensive architecture.",
  },
  {
    number: "02",
    title: "Security Operations",
    description:
      "Building practical detection and monitoring workflows for analyzing security telemetry, identifying threats, and supporting incident response.",
  },
  {
    number: "03",
    title: "GRC",
    description:
      "Developing an understanding of governance, risk, controls, compliance requirements, and security-focused documentation.",
  },
  {
    number: "04",
    title: "AI-Assisted Security",
    description:
      "Exploring evidence-grounded AI systems that assist security analysis while maintaining strict boundaries around tools, evidence, and execution.",
  },
];

export default function SecurityFocus() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".security-focus-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section"
      aria-labelledby="security-focus-title"
    >
      <div className="container">
        <div className="section-heading">
          <div className="security-focus-reveal">
            <p className="eyebrow">01 / Security Focus</p>

            <h2
              id="security-focus-title"
              className="section-title"
            >
              Security engineering with a practical mindset.
            </h2>
          </div>

          <p className="section-description security-focus-reveal">
            My focus is on understanding how security controls work in real
            systems and turning that understanding into practical,
            demonstrable projects.
          </p>
        </div>

        <div className="security-focus-reveal grid gap-px overflow-hidden rounded-2xl border border-(--border) bg-(--border) sm:grid-cols-2">
          {securityAreas.map((area) => (
            <article
              key={area.number}
              className="bg-(--surface) p-7 transition-colors duration-200 hover:bg-(--surface-hover) active:bg-(--surface-hover) md:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs text-(--accent)">
                  {area.number}
                </span>

                <span className="h-px w-10 bg-(--border-hover)" />
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-(--text-primary)">
                {area.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-(--text-secondary)">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
