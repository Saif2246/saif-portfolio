"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const EMAIL = "saifaliikundi@gmail.com";
const GITHUB_URL = "https://github.com/Saif2246";
const LINKEDIN_URL = "https://www.linkedin.com/in/saif-ali-a22230409/";

const contactLinks = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saif-ali-a22230409",
    href: LINKEDIN_URL,
  },
  {
    label: "GitHub",
    value: "github.com/Saif2246",
    href: GITHUB_URL,
  },
];

const labelClass =
  "font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sectionRef = useScrollReveal<HTMLElement>({
    selector: ".contact-reveal",
  });

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyToClipboard = async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Continue with the fallback method.
      }
    }

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    textArea.style.pointerEvents = "none";

    document.body.appendChild(textArea);

    let successful = false;

    try {
      textArea.focus();
      textArea.select();
      successful = document.execCommand("copy");
    } catch {
      successful = false;
    } finally {
      document.body.removeChild(textArea);
    }

    return successful;
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(EMAIL);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setCopied(success);
    setCopyError(!success);

    if (success) {
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className="section"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="contact-reveal">
            <p className="eyebrow">Contact</p>

            <h2 id="contact-title" className="section-title">
              Get in touch.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-(--text-secondary)">
              If you&rsquo;re hiring for internship or entry-level security
              roles, or want to talk about cloud security, GRC, or my projects,
              I&rsquo;d be glad to hear from you.
            </p>

            <div className="mt-8">
              <a href={`mailto:${EMAIL}`} className="button button-primary">
                Email me
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="contact-reveal">
            <p className={labelClass}>Contact details</p>

            <ul aria-label="Contact details" className="mt-5">
              {contactLinks.map((link) => {
                const isEmail = link.label === "Email";
                const isExternal = link.href.startsWith("http");

                return (
                  <li
                    key={link.label}
                    className="group flex items-center justify-between gap-4 border-t border-(--border) py-4 last:border-b"
                  >
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="min-w-0 flex-1 rounded-sm"
                    >
                      <span className={`${labelClass} block`}>
                        {link.label}
                      </span>

                      <span className="mt-1 block truncate text-sm text-(--text-primary) transition-colors duration-200 group-hover:text-(--accent) motion-reduce:transition-none">
                        {link.value}
                      </span>

                      {isExternal && (
                        <span className="sr-only">(opens in a new tab)</span>
                      )}
                    </a>

                    {isEmail ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="button button-secondary min-h-11 w-auto min-w-20 shrink-0 px-4 font-mono text-xs uppercase tracking-[0.14em]"
                      >
                        {copied ? "Copied" : copyError ? "Retry" : "Copy"}
                      </button>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-(--text-muted) transition-colors duration-200 group-hover:text-(--accent) motion-reduce:transition-none"
                      >
                        ↗
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {copied
            ? "Email address copied to clipboard."
            : copyError
              ? "Unable to copy email address."
              : ""}
        </p>
      </div>
    </section>
  );
}