const footerLinkClass =
  "flex min-h-11 items-center rounded-sm px-2 text-xs text-(--text-muted) transition-colors duration-200 hover:text-(--text-primary) motion-reduce:transition-none";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-(--border)">
      <div className="container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-(--text-primary)">
            Saif Ali
          </p>

          <p className="mt-1 text-xs text-(--text-muted)">
            BS Information Technology student · Cloud Security &amp; GRC
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-3 sm:gap-x-5">
              <li>
                <a
                  href="#top"
                  aria-label="Back to top of page"
                  className={footerLinkClass}
                >
                  Back to top ↑
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/Saif2246"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className={footerLinkClass}
                >
                  GitHub
                </a>
              </li>

              <li>
                <a
                  href="https://www.linkedin.com/in/saif-ali-a22230409/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className={footerLinkClass}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>

          <span className="text-xs text-(--text-muted)">
            © {currentYear} Saif Ali
          </span>
        </div>
      </div>
    </footer>
  );
}