"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";

// Lazy-load the high-fidelity 3D Cyber Globe (client-only)
const CyberGlobe = dynamic(() => import("./CyberGlobe"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 flex items-center justify-center opacity-25"
    >
      <div className="h-72 w-72 rounded-full border border-(--accent)/30 animate-pulse" />
    </div>
  ),
});

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isGlobePaused, setIsGlobePaused] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    // Declare prefersReducedMotion exactly once
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If reduced motion is requested, leave elements immediately visible without animation
    if (prefersReducedMotion) {
      return;
    }

    let ctx: gsap.Context | undefined;

    try {
      // Scoped GSAP context for safe React mounting and unmounting
      ctx = gsap.context(() => {
        // 1. Initial State: Synchronously set all reveal targets to hidden with autoAlpha
        // (autoAlpha manages both opacity and visibility to eliminate FOUC and prevent ghost interactions)
        gsap.set(".hero-badge", { autoAlpha: 0, y: 16 });
        gsap.set(".hero-name", { autoAlpha: 0, y: 18 });
        gsap.set(".hero-subtitle", { autoAlpha: 0, y: 16 });
        gsap.set(".hero-headline", { autoAlpha: 0, y: 22 });
        gsap.set(".hero-description", { autoAlpha: 0, y: 18 });
        gsap.set(".hero-cta-btn", { autoAlpha: 0, y: 16 });
        gsap.set(".hero-focus", { autoAlpha: 0 });
        gsap.set(".hero-focus-label", { autoAlpha: 0, y: 12 });
        gsap.set(".hero-focus-tag", { autoAlpha: 0, y: 14 });

        // 2. Exactly one GSAP timeline with cinematic easing and calibrated staggered entrance sequence
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
            duration: 0.75,
          },
          delay: 0.06,
        });

        // Step 1: Status & Simulated Telemetry Badges
        tl.to(".hero-badge", {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          clearProps: "opacity,visibility,transform",
        })
          // Step 2: Cinematic Name Reveal ("Saif Ali")
          .to(
            ".hero-name",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.4"
          )
          // Step 3: Professional Subtitle ("BS Information Technology Student")
          .to(
            ".hero-subtitle",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.5"
          )
          // Step 4: Primary Headline ("Engineering systems for Cloud Security and GRC.")
          .to(
            ".hero-headline",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.45"
          )
          // Step 5: Introduction Description
          .to(
            ".hero-description",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.55"
          )
          // Step 6: CTA Buttons (staggered entrance for Explore Projects, Download Resume, Get in Touch)
          .to(
            ".hero-cta-btn",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.45"
          )
          // Step 7: Core Focus Ribbon & Staggered Focus Tags
          .to(
            ".hero-focus",
            {
              autoAlpha: 1,
              duration: 0.45,
              clearProps: "opacity,visibility",
            },
            "-=0.35"
          )
          .to(
            ".hero-focus-label",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.5,
              clearProps: "opacity,visibility,transform",
            },
            "<"
          )
          .to(
            ".hero-focus-tag",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.35"
          );
      }, content);
    } catch {
      // If GSAP context or timeline initialization throws an error, immediately restore all Hero reveal elements to visible state and natural positions
      try {
        ctx?.revert();
      } catch {
        // Ignore revert error if context was not created
      }
      const revealElements = content.querySelectorAll<HTMLElement>(
        ".hero-gsap-reveal, .hero-focus-label"
      );
      revealElements.forEach((el) => {
        el.style.removeProperty("opacity");
        el.style.removeProperty("visibility");
        el.style.removeProperty("transform");
      });
    }

    return () => {
      ctx?.revert();
    };
  }, []);

  const handleScrollToNext = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const nextSection = document.getElementById("about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = "about";
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="grid-background relative isolate min-h-screen overflow-hidden touch-pan-y"
    >
      {/* 3D Cinematic Cyber Globe Canvas */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <CyberGlobe className="h-full w-full" isPaused={isGlobePaused} />
      </div>

      {/* Cyber gradient vignette overlays for text legibility and depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-linear-to-r from-[#070b12]/96 via-[#070b12]/80 to-[#070b12]/20 lg:to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-linear-to-b from-transparent via-transparent to-[#070b12]/90"
      />

      {/* Top subtle cyan atmospheric horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 z-1 h-96 w-96 rounded-full bg-(--accent) opacity-[0.04] blur-3xl"
      />

      {/* Subtle Hero Quick Controls: Pause/Resume 3D Globe */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 sm:top-6 sm:right-8">
        <button
          type="button"
          onClick={() => setIsGlobePaused((prev) => !prev)}
          className="cyber-badge hover:border-(--accent) hover:text-(--accent) cursor-pointer transition-colors backdrop-blur-md"
          aria-label={isGlobePaused ? "Resume 3D Globe animation" : "Pause 3D Globe animation"}
          title={isGlobePaused ? "Resume 3D Globe animation" : "Pause 3D Globe animation"}
        >
          <span className={isGlobePaused ? "h-1.5 w-1.5 rounded-full bg-(--warning)" : "cyber-badge-pulse"} />
          <span>{isGlobePaused ? "Resume 3D" : "Pause 3D"}</span>
        </button>
      </div>

      <div className="container relative z-10 pointer-events-none">
        <div className="flex min-h-[calc(100vh-72px)] items-center py-20 md:py-28 pointer-events-none">
          <div ref={contentRef} className="max-w-4xl pointer-events-auto">
            {/* 1. Status & Telemetry Indicators */}
            <div className="hero-badge hero-gsap-reveal mb-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-(--border) bg-[#0c121c]/80 px-3 py-1 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-(--success)" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-(--text-secondary)">
                  Available for opportunities
                </span>
              </div>

              {/* Clearly labeled simulated telemetry badge per rules */}
              <div className="cyber-badge cyber-badge-simulated hidden sm:inline-flex">
                <span className="cyber-badge-pulse" />
                <span>3D Infrastructure // Simulated Telemetry</span>
              </div>
            </div>

            {/* 2. Cinematic Name Reveal */}
            <div className="hero-name hero-gsap-reveal mb-3">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-(--accent)">
                <span className="h-1.5 w-1.5 rounded-full bg-(--accent) shadow-[0_0_8px_var(--accent)]" />
                Saif Ali
              </span>
            </div>

            {/* 3. Professional Subtitle */}
            <p className="hero-subtitle hero-gsap-reveal mb-5 font-mono text-sm font-medium text-(--accent)">
              BS Information Technology Student
            </p>

            {/* 4. Primary Headline */}
            <h1 className="hero-headline hero-gsap-reveal max-w-4xl text-5xl font-bold tracking-tight text-(--text-primary) sm:text-6xl md:text-7xl lg:text-[5.15rem] lg:leading-[1.03]">
              Engineering systems for{" "}
              <span className="text-(--accent) drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]">
                Cloud Security
              </span>{" "}
              and GRC.
            </h1>

            {/* 5. Introduction Description */}
            <p className="hero-description hero-gsap-reveal mt-7 max-w-2xl text-base leading-8 text-(--text-secondary) sm:text-lg">
              I&apos;m Saif Ali, an Information Technology student focused on
              cloud security engineering, security operations, governance, risk,
              compliance, automation, and AI-assisted security analysis.
            </p>

            {/* 6. CTAs */}
            <div className="hero-cta hero-gsap-reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="hero-cta-btn hero-gsap-reveal button button-primary transition-transform duration-200 active:scale-[0.97]"
              >
                Explore Projects
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-btn hero-gsap-reveal button button-secondary transition-transform duration-200 active:scale-[0.97]"
              >
                Download Resume
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href="#contact"
                className="hero-cta-btn hero-gsap-reveal button button-secondary transition-transform duration-200 active:scale-[0.97]"
              >
                Get in Touch
              </a>
            </div>

            {/* 7. Core Focus Ribbon */}
            <div className="hero-focus hero-gsap-reveal mt-12 border-t border-(--border) pt-6">
              <div
                className="flex max-w-full items-center gap-3 overflow-x-auto pb-2 sm:gap-4"
                style={{
                  scrollbarWidth: "none",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <span className="hero-focus-label shrink-0 font-mono text-xs text-(--text-muted)">
                  Focus
                </span>

                <span className="hero-focus-tag hero-gsap-reveal shrink-0 rounded-full border border-(--border) bg-white/3 px-3 py-1.5 text-xs text-(--text-secondary) transition-colors hover:border-(--accent)/40 sm:text-sm">
                  Cloud Security
                </span>

                <span className="hero-focus-tag hero-gsap-reveal shrink-0 rounded-full border border-(--border) bg-white/3 px-3 py-1.5 text-xs text-(--text-secondary) transition-colors hover:border-(--accent)/40 sm:text-sm">
                  GRC
                </span>

                <span className="hero-focus-tag hero-gsap-reveal shrink-0 rounded-full border border-(--border) bg-white/3 px-3 py-1.5 text-xs text-(--text-secondary) transition-colors hover:border-(--accent)/40 sm:text-sm">
                  Security Operations
                </span>

                <span className="hero-focus-tag hero-gsap-reveal shrink-0 rounded-full border border-(--border) bg-white/3 px-3 py-1.5 text-xs text-(--text-secondary) transition-colors hover:border-(--accent)/40 sm:text-sm">
                  AI Security
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center sm:bottom-7">
        <a
          href="#about"
          onClick={handleScrollToNext}
          aria-label="Scroll to Security Focus section"
          className="group flex flex-col items-center gap-2 p-2 text-(--text-muted) transition-all duration-300 hover:text-(--accent) focus-visible:outline-hidden"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-(--text-muted) transition-all duration-300 group-hover:text-(--accent) group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] sm:text-[10px] sm:tracking-[0.25em]">
            SCROLL TO EXPLORE
          </span>

          <div
            aria-hidden="true"
            className="relative h-8 w-px overflow-hidden rounded-full bg-(--accent)/20 transition-all duration-300 group-hover:bg-(--accent)/40 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.55)] sm:h-10"
          >
            <div className="hero-scroll-pulse h-1/2 w-full rounded-full bg-linear-to-b from-transparent via-(--accent) to-(--accent-strong)" />
          </div>
        </a>

        <style>{`
          @keyframes heroScrollPulse {
            0% {
              transform: translateY(-100%);
              opacity: 0;
            }
            30% {
              opacity: 1;
            }
            70% {
              opacity: 1;
            }
            100% {
              transform: translateY(220%);
              opacity: 0;
            }
          }

          .hero-scroll-pulse {
            animation: heroScrollPulse 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-scroll-pulse {
              animation: none;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
