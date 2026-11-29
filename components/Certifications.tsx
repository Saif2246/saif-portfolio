"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const certificate = {
  title: "Google Cybersecurity Professional Certificate",
  issuer: "Google Career Certificates",
  platform: "Coursera",
  date: "December 28, 2025",
  courses: "9 courses",
  certificateUrl:
    "/certificates/google-cybersecurity-professional-certificate.pdf",
  verificationUrl:
    "https://coursera.org/verify/professional-cert/6KW22LPQ6C12",
};

const experience = {
  title: "Cyber Security Virtual Internship",
  organization: "CodeAlpha",
  period: "20 May – 20 June 2026",
  type: "Virtual internship",
};

const recognitions = [
  {
    id: "aws-bedrock-workshop",
    kind: "Workshop participation",
    title: "Building AI Applications with AWS Bedrock",
    issuer: "AWS Student Builder Group at University of Layyah",
    linkLabel: "View workshop certificate",
    linkContext: "for Building AI Applications with AWS Bedrock",
    href: "/certificates/aws-bedrock-workshop-certificate.pdf",
  },
  {
    id: "aws-student-builder-achievement",
    kind: "Recognition",
    title: "Outstanding achievement in a local AWS Student Builder Group",
    issuer: "AWS Student Builder Group at University of Layyah",
    linkLabel: "View achievement certificate",
    linkContext:
      "for outstanding achievement in a local AWS Student Builder Group",
    href: "/certificates/aws-student-builder-achievement-certificate.pdf",
  },
];

const labelClass =
  "font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-(--text-primary) transition-colors duration-200 hover:text-(--accent) motion-reduce:transition-none";

export default function Certifications() {
  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".certifications-reveal",
  });

  return (
    <section
      ref={sectionRef}
      id="certifications"
      aria-labelledby="certifications-title"
      className="section"
    >
      <div className="container">
        <div className="section-header certifications-reveal">
          <p className="eyebrow">Certifications &amp; Experience</p>

          <h2 id="certifications-title" className="section-title">
            Certifications, experience & recognition.
          </h2>
        </div>

        <div className="max-w-4xl space-y-10">
          <div className="certifications-reveal">
            <h3 className={labelClass}>Certification</h3>

            <article
              aria-labelledby="certificate-title"
              className="mt-4 rounded-(--ui-radius-lg) border border-(--border) bg-(--surface) p-6 sm:p-8"
            >
              <p className="text-sm text-(--text-secondary)">
                {certificate.issuer} · {certificate.platform}
              </p>

              <h4
                id="certificate-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary)"
              >
                {certificate.title}
              </h4>

              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className={labelClass}>Completed</dt>
                  <dd className="mt-2 text-sm text-(--text-secondary)">
                    {certificate.date}
                  </dd>
                </div>

                <div>
                  <dt className={labelClass}>Program</dt>
                  <dd className="mt-2 text-sm text-(--text-secondary)">
                    Professional Certificate, {certificate.courses}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-(--text-secondary)">
                Completed nine courses covering cybersecurity foundations,
                security risks, networks and network security, Linux and SQL,
                vulnerabilities, detection and response, Python automation, and
                cybersecurity career preparation.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={certificate.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  View certificate
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>

                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Verify credential
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          </div>

          <div className="certifications-reveal">
            <h3 className={labelClass}>Experience</h3>

            <article
              aria-labelledby="experience-title"
              className="mt-4 flex flex-col gap-4 rounded-(--ui-radius-lg) border border-(--border) bg-(--surface) p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
            >
              <div>
                <h4
                  id="experience-title"
                  className="text-xl font-semibold tracking-tight text-(--text-primary)"
                >
                  {experience.title}
                </h4>

                <p className="mt-1.5 text-sm text-(--text-secondary)">
                  {experience.organization} · {experience.period}
                </p>
              </div>

              <p className="tag w-fit">{experience.type}</p>
            </article>
          </div>

          <div className="certifications-reveal">
            <h3 className={labelClass}>Workshops &amp; Recognition</h3>

            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {recognitions.map((item) => (
                <li key={item.id} className="flex">
                  <article
                    aria-labelledby={`${item.id}-title`}
                    className="flex w-full flex-col rounded-(--ui-radius-lg) border border-(--border) bg-(--surface-muted) p-5 sm:p-6"
                  >
                    <p className={labelClass}>{item.kind}</p>

                    <h4
                      id={`${item.id}-title`}
                      className="mt-3 text-base font-medium tracking-tight text-(--text-primary)"
                    >
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-sm leading-6 text-(--text-secondary)">
                      {item.issuer}
                    </p>

                    <div className="mt-auto pt-3">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {item.linkLabel}
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only">
                          {` ${item.linkContext} (PDF, opens in a new tab)`}
                        </span>
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}