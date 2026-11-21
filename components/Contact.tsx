"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const contactLinks = [
  {
    label: "Email",
    value: "saifaliikundi@gmail.com",
    href: "mailto:saifaliikundi@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/Saif2246",
    href: "https://github.com/Saif2246",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saif-ali-a22230409",
    href: "https://www.linkedin.com/in/saif-ali-a22230409/",
  },
];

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
    const success = await copyToClipboard("saifaliikundi@gmail.com");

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
    <section ref={sectionRef} id="contact" className="section">
      <div className="container">
        <div className="rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="contact-reveal">
                <p className="eyebrow">10 / Contact</p>

                <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl md:text-5xl">
                  Let&apos;s connect around security, engineering, and
                  opportunities.
                </h2>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-(--text-secondary) md:text-base contact-reveal">
                I&apos;m interested in practical security engineering,
                cloud security, GRC, and opportunities where I can continue
                building real-world technical experience.
              </p>
            </div>

            <div className="space-y-3 contact-reveal">
              {contactLinks.map((link) => {
                const isEmail = link.label === "Email";
                const isExternal = link.href.startsWith("http");

                return (
                  <div
                    key={link.label}
                    className="group flex items-center justify-between rounded-xl border border-(--border) bg-(--background) px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--border-hover) active:translate-y-0 active:border-(--border-hover) sm:px-5 motion-reduce:transition-none motion-reduce:hover:transform-none"
                  >
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="min-w-0 flex-1 rounded-md outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--accent)"
                    >
                      <p className="text-sm font-medium text-(--text-primary)">
                        {link.label}
                      </p>

                      <p className="mt-1 truncate text-xs text-(--text-muted)">
                        {link.value}
                      </p>
                    </a>

                    {isEmail ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="ml-3 flex min-h-11 min-w-14 shrink-0 items-center justify-center rounded-lg border border-(--border) px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-(--text-muted) transition-all duration-200 hover:border-(--border-hover) hover:text-(--accent) active:scale-95 active:border-(--border-hover) active:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) motion-reduce:transition-none sm:ml-4"
                        aria-label="Copy email address"
                      >
                        {copied ? "Copied" : copyError ? "Retry" : "Copy"}
                      </button>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="ml-3 shrink-0 text-(--text-muted) transition-all duration-300 group-hover:translate-x-1 group-hover:text-(--accent) group-active:translate-x-1 group-active:text-(--accent) sm:ml-4 motion-reduce:transition-none"
                      >
                        ↗
                      </span>
                    )}
                  </div>
                );
              })}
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
      </div>
    </section>
  );
}
