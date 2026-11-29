const reveal =
  "transition-[opacity,translate] duration-700 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none";

const focusAreas = [
  {
    title: "Security Monitoring",
    detail: "Log parsing, detection and correlation",
    status: "Used in projects",
  },
  {
    title: "Network Analysis",
    detail: "Port scanning, service enumeration and Nmap result analysis",
    status: "Used in projects",
  },
  {
    title: "Configuration Auditing",
    detail: "Firewall and ACL rule review with risk reporting",
    status: "Used in projects",
  },
  {
    title: "Cloud Security (Learning)",
    detail: "AWS security, risk and compliance foundations",
    status: "Learning",
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-(--border)"
    >
      <div className="container">
        <div className="pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-24 lg:pb-16">
          <p
            className={`${reveal} eyebrow mb-6 flex-wrap text-xs sm:text-[0.8125rem]`}
          >
            <span className="text-(--text-primary)">Saif Ali</span>
            <span aria-hidden="true" className="text-(--border-hover)">
              /
            </span>
            <span>BS Information Technology Student</span>
          </p>

          <h1
            id="hero-heading"
            className={`${reveal} delay-75 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight text-(--text-primary) sm:text-5xl lg:text-[3.5rem]`}
          >
            <span className="block">Building practical security tools.</span>
            <span className="block text-(--text-secondary)">
              Moving toward{" "}
              <span className="text-(--accent)">Cloud Security &amp; GRC</span>.
            </span>
          </h1>

          <p
            className={`${reveal} delay-150 mt-6 max-w-2xl text-base leading-8 text-(--text-secondary) sm:text-lg`}
          >
            I&rsquo;m an IT student developing hands-on security projects in
            monitoring, network analysis, and configuration auditing. Currently
            building my foundation in AWS security, risk, and compliance.
          </p>

          <div
            className={`${reveal} delay-200 mt-9 flex flex-col gap-3 sm:flex-row`}
          >
            <a href="#projects" className="button button-primary">
              Explore Projects
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              Download Resume
              <span aria-hidden="true">↓</span>
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </div>

          <div className={`${reveal} delay-300 mt-14 sm:mt-16`}>
            <ul
              aria-label="Focus areas"
              className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-(--border) pt-6 lg:grid-cols-4 lg:gap-x-8"
            >
              {focusAreas.map((area) => (
                <li key={area.title}>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)">
                    {area.status}
                  </p>

                  <p className="mt-2 text-sm font-medium text-(--text-primary)">
                    {area.title}
                  </p>

                  <p className="mt-1.5 text-sm leading-6 text-(--text-secondary)">
                    {area.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}