"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const usedSkills = [
  { name: "Python", context: "All four projects" },
  {
    name: "Linux / Kali Linux",
    context: "Network tools and the Firewall & ACL Rule Auditor",
  },
  {
    name: "Network analysis",
    context: "Reconnaissance and enumeration tools",
  },
  {
    name: "TCP/IP and networking fundamentals",
    context: "Network Service Enumeration Tool",
  },
  {
    name: "Socket programming and multithreading",
    context: "Network Service Enumeration Tool",
  },
  {
    name: "Nmap",
    context: "Network Reconnaissance & Database Analyzer",
  },
  { name: "Wireshark", context: "Networking and security labs" },
  { name: "Log analysis", context: "KiroTrace" },
  {
    name: "Security configuration auditing",
    context: "Firewall & ACL Rule Auditor",
  },
  {
    name: "MySQL / MariaDB",
    context: "Network Reconnaissance & Database Analyzer",
  },
  { name: "Streamlit", context: "KiroTrace" },
  { name: "Docker", context: "KiroTrace" },
  { name: "Ollama and RAG", context: "KiroTrace" },
  {
    name: "Git / GitHub",
    context: "Project development and version control",
  },
];

const learningSkills = [
  "AWS Cloud Security",
  "Cloud IAM",
  "CSPM concepts",
  "Cloud security posture assessment",
  "GRC",
  "CIS Benchmarks",
  "NIST frameworks",
];

export default function Skills() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".skills-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-title"
      className="section"
    >
      <div className="container">
        <div className="section-heading">
          <div className="skills-reveal">
            <p className="eyebrow">Skills</p>

            <h2 id="skills-title" className="section-title">
              What I&rsquo;ve used, and what I&rsquo;m learning.
            </h2>
          </div>

          <p className="section-description skills-reveal">
            Skills are split by how I&rsquo;ve used them: applied in projects
            and labs, or still being learned.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.45fr_0.8fr]">
          <article
            aria-labelledby="skills-used-title"
            className="skills-reveal rounded-(--ui-radius-lg) border border-(--border) bg-(--surface) p-6 md:p-8"
          >
            <h3
              id="skills-used-title"
              className="text-xl font-semibold tracking-tight text-(--text-primary)"
            >
              Used in projects
            </h3>

            <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
              Tools and techniques applied in my projects and labs.
            </p>

            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {usedSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="border-t border-(--border) py-3.5"
                >
                  <p className="text-sm font-medium text-(--text-primary)">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-sm leading-6 text-(--text-muted)">
                    {skill.context}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <article
            aria-labelledby="skills-learning-title"
            className="skills-reveal rounded-(--ui-radius-lg) border border-dashed border-(--border-hover) bg-(--surface-muted) p-6 md:p-8"
          >
            <h3
              id="skills-learning-title"
              className="text-xl font-semibold tracking-tight text-(--text-primary)"
            >
              Currently learning
            </h3>

            <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
              Topics I&rsquo;m studying. These are not professional experience.
            </p>

            <ul className="mt-6">
              {learningSkills.map((skill) => (
                <li
                  key={skill}
                  className="border-t border-(--border) py-3.5 text-sm font-medium text-(--text-primary)"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}