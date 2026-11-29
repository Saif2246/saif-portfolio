"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

const SCREENSHOT_SRC = "/images/05-kirotrace-evidence.png";

const pipelineSteps = [
  "Log Collection",
  "Parsing & Normalization",
  "Detection & Correlation",
  "Evidence Retrieval",
  "AI-Assisted Analysis",
  "Policy-Controlled Tools",
  "Audit & Session Tracking",
];

const projectFeatures = [
  {
    title: "Detection",
    description:
      "Parses and normalizes security logs before applying deterministic detection and correlation logic.",
  },
  {
    title: "Evidence",
    description:
      "Grounds AI responses in retrieved security evidence rather than relying on unsupported model output.",
  },
  {
    title: "Controls",
    description:
      "Separates security analysis from controlled tool execution and applies policy checks before execution.",
  },
  {
    title: "Auditability",
    description:
      "Records security assistant activity through structured audit logging for traceability.",
  },
];

const FOCUSABLE =
  'a[href],area[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const labelClass =
  "font-mono text-xs uppercase tracking-[0.14em] text-(--text-muted)";

export function FlagshipProject({ project }: { project: Project }) {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isImageOpen) return;

    const previousOverflow = document.body.style.overflow;
    const imageButton = imageButtonRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsImageOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE)
        ).filter((el) => !el.closest("[inert]"));

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      imageButton?.focus();
    };
  }, [isImageOpen]);

  return (
    <>
      <article
        aria-labelledby="flagship-title"
        className="overflow-hidden rounded-(--ui-radius-lg) border border-(--border) bg-(--surface)"
      >
        <div className="grid gap-10 p-7 md:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div
              className={`${labelClass} flex flex-wrap items-center gap-x-3 gap-y-1`}
            >
              <span className="text-(--accent)">Flagship project</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
              {project.status && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{project.status}</span>
                </>
              )}
            </div>

            <h3
              id="flagship-title"
              className="mt-5 text-3xl font-semibold tracking-tight text-(--text-primary) md:text-4xl"
            >
              {project.title}
            </h3>

            <p className="mt-4 max-w-2xl text-base leading-7 text-(--text-secondary)">
              {project.description}
            </p>

            <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="tag">
                  {technology}
                </li>
              ))}
            </ul>

            <p className={`${labelClass} mt-9`}>What it demonstrates</p>

            <dl className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {projectFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="border-t border-(--border) pt-4"
                >
                  <dt className="text-sm font-medium text-(--text-primary)">
                    {feature.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-(--text-secondary)">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={project.href}
                aria-label={`Read case study: ${project.title}`}
                className="button button-primary"
              >
                Read case study
                <span aria-hidden="true">→</span>
              </a>

              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  View repository
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>

          <div className="border-t border-(--border) pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className={labelClass}>Processing pipeline</p>

            <ol className="mt-5">
              {pipelineSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-baseline gap-4 border-t border-(--border) py-3 last:border-b"
                >
                  <span className="w-6 shrink-0 font-mono text-xs text-(--text-muted)">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-(--text-secondary)">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="border-t border-(--border) bg-(--surface-muted) p-7 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className={labelClass}>Demo evidence</p>

              <h4 className="mt-3 text-xl font-semibold tracking-tight text-(--text-primary)">
                Evidence-grounded security analysis
              </h4>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                A KiroTrace analysis showing retrieved security telemetry,
                evidence-grounded assessment, and defensive recommendations for
                suspicious SSH authentication activity.
              </p>
            </div>

            <button
              ref={imageButtonRef}
              type="button"
              onClick={() => setIsImageOpen(true)}
              aria-label="Expand KiroTrace evidence screenshot"
              aria-haspopup="dialog"
              className="relative block w-full cursor-zoom-in overflow-hidden rounded-(--ui-radius-md) border border-(--border) text-left transition-colors duration-200 hover:border-(--border-hover) focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--accent)"
            >
              <Image
                src={SCREENSHOT_SRC}
                alt="KiroTrace evidence-grounded security analysis showing suspicious SSH authentication activity"
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-auto w-full"
              />

              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 rounded-md border border-white/20 bg-black/70 px-3 py-1.5 font-mono text-xs text-white"
              >
                Expand
              </span>
            </button>
          </div>
        </div>
      </article>

      {isImageOpen && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-3 md:p-10"
          onClick={() => setIsImageOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="KiroTrace evidence screenshot preview"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white md:right-5 md:top-5"
          >
            ×
          </button>

          <div
            className="relative max-h-full w-full max-w-6xl overflow-hidden rounded-xl border border-white/15 bg-(--surface)"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={SCREENSHOT_SRC}
              alt="Expanded KiroTrace evidence-grounded security analysis screenshot"
              width={1600}
              height={900}
              sizes="100vw"
              className="h-auto max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

/**
 * The flagship now renders inside the Projects section (see Projects.tsx),
 * so the standalone section that page.tsx still imports is intentionally empty.
 */
export default function FeaturedProject() {
  return null;
}