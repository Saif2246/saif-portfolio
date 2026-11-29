"use client";

import type { RefObject } from "react";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Use isomorphic layout effect: useLayoutEffect in the browser to set initial animation
// states synchronously before paint (preventing FOUC), falling back to useEffect during SSR.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Safely register ScrollTrigger in browser runtime environment
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ScrollRevealOptions {
  /**
   * CSS selector for elements to reveal within the container.
   * Defaults to ".scroll-reveal, [data-scroll-reveal]".
   */
  selector?: string;
  /**
   * ScrollTrigger start position relative to viewport. Default: "top 85%".
   */
  start?: string;
  /**
   * Whether the reveal animation executes only once. Default: true.
   */
  once?: boolean;
  /**
   * Initial vertical offset in pixels. Default: 20.
   */
  y?: number;
  /**
   * Animation duration in seconds. Default: 0.7.
   */
  duration?: number;
  /**
   * GSAP easing function. Default: "power2.out".
   */
  ease?: string;
  /**
   * Stagger delay between matched elements in seconds. Default: 0.08.
   */
  stagger?: number;
  /**
   * Optional initial delay before animation in seconds. Default: 0.
   */
  delay?: number;
  /**
   * CSS properties to remove from element style attribute on completion.
   * Default: "opacity,visibility,transform".
   */
  clearProps?: string;
  /**
   * Trigger element or selector for ScrollTrigger. Defaults to the container ref.
   */
  trigger?: string | HTMLElement | null;
  /**
   * Whether the scroll reveal animation is active. Default: true.
   */
  enabled?: boolean;
}

/**
 * Reusable hook for GSAP ScrollTrigger section reveal animations.
 *
 * Supports two usage patterns:
 * 1. Let the hook manage and return the container ref:
 *    const sectionRef = useScrollReveal<HTMLElement>({ selector: ".reveal-item" });
 *
 * 2. Supply an existing container ref:
 *    const sectionRef = useRef<HTMLElement>(null);
 *    useScrollReveal(sectionRef, { selector: ".reveal-item" });
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options?: ScrollRevealOptions
): RefObject<T | null>;
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
  options?: ScrollRevealOptions
): RefObject<T | null>;
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  targetOrOptions?: RefObject<T | null> | ScrollRevealOptions,
  maybeOptions?: ScrollRevealOptions
): RefObject<T | null> {
  const internalRef = useRef<T | null>(null);

  const isRefObject = (
    val: unknown
  ): val is RefObject<T | null> => {
    return (
      val !== null &&
      typeof val === "object" &&
      "current" in (val as Record<string, unknown>)
    );
  };

  const containerRef = isRefObject(targetOrOptions)
    ? targetOrOptions
    : internalRef;

  const options: ScrollRevealOptions = isRefObject(targetOrOptions)
    ? (maybeOptions ?? {})
    : (targetOrOptions ?? {});

  const {
    selector = ".scroll-reveal, [data-scroll-reveal]",
    start = "top 85%",
    once = true,
    y = 20,
    duration = 0.7,
    ease = "power2.out",
    stagger = 0.08,
    delay = 0,
    clearProps = "opacity,visibility,transform",
    trigger,
    enabled = true,
  } = options;

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    // Respect prefers-reduced-motion: if enabled, leave content visible and skip animations
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    let ctx: gsap.Context | undefined;

    try {
      // Scoped GSAP context for safe React mounting and unmounting
      ctx = gsap.context(() => {
        const targets = container.querySelectorAll<HTMLElement>(selector);
        if (targets.length === 0) return;

        // Set initial state synchronously within GSAP context.
        // Use opacity, not autoAlpha: autoAlpha also sets visibility:hidden, which
        // removes content from the tab order and accessibility tree until revealed.
        gsap.set(targets, {
          opacity: 0,
          y,
        });

        // Trigger reveal animation when scrolled into view
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration,
          ease,
          stagger,
          delay,
          clearProps,
          scrollTrigger: {
            trigger: trigger ?? container,
            start,
            once,
          },
        });
      }, container);
    } catch {
      // Fail-safe: if GSAP context or ScrollTrigger initialization fails,
      // revert context and clear inline styles so content is never left hidden
      try {
        ctx?.revert();
      } catch {
        // Ignore revert error if context was not successfully constructed
      }

      const elements = container.querySelectorAll<HTMLElement>(selector);
      elements.forEach((el) => {
        el.style.removeProperty("opacity");
        el.style.removeProperty("visibility");
        el.style.removeProperty("transform");
      });
    }

    // Effect cleanup: only returns a void cleanup function
    return () => {
      ctx?.revert();
    };
  }, [
    containerRef,
    selector,
    start,
    once,
    y,
    duration,
    ease,
    stagger,
    delay,
    clearProps,
    trigger,
    enabled,
  ]);

  // Hook returns the container ref
  return containerRef;
}