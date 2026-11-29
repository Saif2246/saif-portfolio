"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const focusAreas = [
  {
    area: "Security monitoring",
    evidence: "KiroTrace: log analysis, detection and correlation",
  },
  {
    area: "Network security",
    evidence: "Reconnaissance and service enumeration tools",
  },
  {
    area: "Configuration auditing",
    evidence: "Firewall and ACL rule auditor",
  },
  {
    area: "Cloud security & GRC",
    evidence: "Currently learning: AWS security, IAM, CIS Benchmarks and NIST",
  },
];

export default function SecurityFocus() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".about-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="section-header about-reveal">
          <p className="eyebrow">About</p>

          <h2 id="about-title" className="section-title">
            Practical security work, with a clear direction.
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="about-reveal max-w-2xl">
            <p className="text-lg leading-8 text-(--text-primary)">
              I&rsquo;m a BS Information Technology student at the University
              of Layyah. I build hands-on security projects in Python on Linux,
              covering security monitoring, network analysis, and configuration
              auditing.
            </p>

            <p className="mt-6 text-base leading-8 text-(--text-secondary)">
              I&rsquo;m now building a foundation in cloud security and
              governance, risk, and compliance (GRC): AWS security, cloud IAM,
              and frameworks such as CIS Benchmarks and NIST. These are
              learning areas I&rsquo;m developing alongside my project work.
            </p>
          </div>

          <div className="about-reveal">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)">
              Focus and evidence
            </p>

            <dl className="mt-5">
              {focusAreas.map((item) => (
                <div
                  key={item.area}
                  className="border-t border-(--border) py-4 last:border-b"
                >
                  <dt className="text-sm font-medium text-(--text-primary)">
                    {item.area}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-(--text-secondary)">
                    {item.evidence}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}