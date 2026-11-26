"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";

export function SiteMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let context: gsap.Context | undefined;
    let frameId: number | undefined;

    const initializeMotion = () => {
      const headerReady = scope.querySelector(
        '.site-header[data-hydrated="true"]',
      );
      const dockReady = scope.querySelector(
        '.mobile-dock[data-hydrated="true"]',
      );

      if (!headerReady || !dockReady) return;

      observer.disconnect();
      frameId = window.requestAnimationFrame(() => {
        gsap.registerPlugin(ScrollTrigger);

        context = gsap.context(() => {
          const media = gsap.matchMedia();

          media.add("(prefers-reduced-motion: no-preference)", () => {
            const intro = gsap.timeline({
              defaults: { ease: "power3.out" },
            });

            intro
              .from("[data-motion='brand']", {
                autoAlpha: 0,
                y: -10,
                duration: 0.7,
              })
              .from(
                "[data-motion='nav'] a",
                { autoAlpha: 0, y: -10, duration: 0.6, stagger: 0.06 },
                "-=0.4",
              )
              .from(
                "[data-motion='header-actions'] > *",
                { autoAlpha: 0, y: -8, duration: 0.55, stagger: 0.05 },
                "-=0.38",
              )
              .from(
                "[data-motion='hero-eyebrow']",
                { autoAlpha: 0, y: 16, duration: 0.65 },
                "-=0.1",
              )
              .from(
                "[data-motion='hero-title']",
                { autoAlpha: 0, y: 24, duration: 0.9 },
                "-=0.4",
              )
              .from(
                "[data-motion='hero-description']",
                { autoAlpha: 0, y: 16, duration: 0.7 },
                "-=0.48",
              )
              .from(
                "[data-motion='hero-actions'] > *",
                { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.1 },
                "-=0.4",
              )
              .from(
                "[data-motion='hero-photo']",
                {
                  clipPath: "inset(0 0 100% 0 round 48% 48% 0 0)",
                  duration: 1.35,
                  ease: "power2.inOut",
                },
                "-=0.9",
              )
              .from(
                "[data-motion='hero-note']",
                { autoAlpha: 0, y: 10, duration: 0.6 },
                "-=0.7",
              );

            gsap.utils
              .toArray<HTMLElement>("[data-motion='reveal']")
              .forEach((element) => {
                gsap.from(element, {
                  autoAlpha: 0,
                  y: 22,
                  duration: 0.85,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 86%",
                    once: true,
                  },
                });
              });

            gsap.utils
              .toArray<HTMLElement>("[data-motion='stagger']")
              .forEach((group) => {
                gsap.from(group.children, {
                  autoAlpha: 0,
                  y: 20,
                  duration: 0.75,
                  stagger: 0.12,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: group,
                    start: "top 84%",
                    once: true,
                  },
                });
              });
          });

          media.add(
            "(min-width: 761px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
            () => {
              const lenis = new Lenis({
                anchors: true,
                autoRaf: false,
                smoothWheel: true,
                syncTouch: false,
              });
              const updateScrollTrigger = () => ScrollTrigger.update();
              const tick = (time: number) => lenis.raf(time * 1000);

              lenis.on("scroll", updateScrollTrigger);
              gsap.ticker.add(tick);
              gsap.ticker.lagSmoothing(0);

              gsap.to("[data-motion='hero-photo']", {
                yPercent: 4,
                scale: 1.04,
                ease: "none",
                scrollTrigger: {
                  trigger: ".hero",
                  start: "top top",
                  end: "bottom top",
                  scrub: 1,
                },
              });

              ScrollTrigger.refresh();

              return () => {
                gsap.ticker.remove(tick);
                lenis.destroy();
                gsap.ticker.lagSmoothing(500, 33);
              };
            },
          );

          return () => media.revert();
        }, scope);
      });
    };

    const observer = new MutationObserver(initializeMotion);
    observer.observe(scope, {
      attributes: true,
      attributeFilter: ["data-hydrated"],
      subtree: true,
    });
    initializeMotion();

    return () => {
      observer.disconnect();
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
      context?.revert();
    };
  }, []);

  return (
    <div className="motion-root" ref={scopeRef}>
      {children}
    </div>
  );
}
