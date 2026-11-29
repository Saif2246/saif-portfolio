"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

const GITHUB_URL = "https://github.com/Saif2246";

const desktopLinkClass =
  "relative rounded-sm py-1 text-sm font-medium text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) aria-[current=location]:text-(--text-primary) after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-(--accent) after:transition-transform after:duration-200 aria-[current=location]:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none";

const mobileLinkClass =
  "flex min-h-12 items-center border-b border-(--border) text-base font-medium text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) aria-[current=location]:text-(--text-primary) motion-reduce:transition-none";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const targets = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          setActiveId((prev) =>
            entry.isIntersecting ? id : prev === id ? null : prev
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  // Mobile menu behavior: scroll lock, Escape, outside click, auto-close on desktop.
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target;

      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const mql = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsideClick);
    mql.addEventListener("change", handleMediaChange);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsideClick);
      mql.removeEventListener("change", handleMediaChange);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-(--border) bg-(--background)">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:border focus:border-(--accent) focus:bg-(--surface-elevated) focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-(--accent)"
      >
        Skip to content
      </a>

      <div className="container">
        <nav
          className="flex h-(--nav-height) items-center justify-between"
          aria-label="Primary navigation"
        >
          <a
            href="#top"
            onClick={closeMenu}
            aria-label="Saif Ali home"
            className="group flex items-center gap-3 rounded-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-(--border) bg-(--surface) font-mono text-[0.8125rem] font-semibold tracking-tight text-(--text-primary) transition-colors duration-200 group-hover:border-(--accent) group-hover:text-(--accent) motion-reduce:transition-none">
              SA
            </span>

            <span className="hidden text-sm font-semibold tracking-tight text-(--text-primary) sm:block">
              Saif Ali
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={
                      activeId === item.href.slice(1) ? "location" : undefined
                    }
                    className={desktopLinkClass}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <span aria-hidden="true" className="h-4 w-px bg-(--border)" />

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm py-1 text-sm font-medium text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) motion-reduce:transition-none"
            >
              GitHub
              <span aria-hidden="true" className="text-xs">
                ↗
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href="#contact"
              className="button button-primary min-h-10 px-4 text-[0.8125rem]"
            >
              Contact
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-md border border-(--border) text-(--text-primary) transition-colors duration-200 hover:border-(--border-hover) motion-reduce:transition-none lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-1.25">
              <span
                className={`block h-px w-full bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  isOpen ? "translate-y-0.75 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  isOpen ? "-translate-y-0.75 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile navigation panel */}
      <nav
        ref={menuRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-b border-(--border) bg-(--background) transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none lg:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="container py-3">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={
                    activeId === item.href.slice(1) ? "location" : undefined
                  }
                  className={mobileLinkClass}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="grid gap-3 pt-5 pb-3">
            <a
              href="#contact"
              onClick={closeMenu}
              className="button button-primary"
            >
              Contact
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              GitHub
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}