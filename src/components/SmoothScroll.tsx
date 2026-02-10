"use client";

import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || !finePointer) return;

    const root = document.documentElement;
    let current = window.scrollY;
    let target = current;
    let rafId: number | null = null;

    const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    const isEditable = (targetEl: EventTarget | null) => {
      if (!(targetEl instanceof HTMLElement)) return false;
      const tag = targetEl.tagName.toLowerCase();
      return targetEl.isContentEditable || tag === "input" || tag === "textarea" || tag === "select";
    };

    const hasScrollableParent = (targetEl: EventTarget | null) => {
      let element = targetEl instanceof HTMLElement ? targetEl : null;
      while (element && element !== document.body) {
        const style = window.getComputedStyle(element);
        const overflowY = style.overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && element.scrollHeight > element.clientHeight) {
          return true;
        }
        element = element.parentElement;
      }
      return false;
    };

    const update = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        rafId = null;
      } else {
        rafId = requestAnimationFrame(update);
      }
      window.scrollTo(0, current);
    };

    const start = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || isEditable(event.target) || hasScrollableParent(event.target)) return;
      event.preventDefault();
      target = clamp(target + event.deltaY, 0, maxScroll());
      start();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isEditable(event.target)) return;

      const pageStep = window.innerHeight * 0.9;
      let delta: number | null = null;

      switch (event.key) {
        case "ArrowDown":
          delta = 120;
          break;
        case "ArrowUp":
          delta = -120;
          break;
        case "PageDown":
          delta = pageStep;
          break;
        case "PageUp":
          delta = -pageStep;
          break;
        case " ":
          delta = event.shiftKey ? -pageStep : pageStep;
          break;
        case "Home":
          target = 0;
          event.preventDefault();
          start();
          return;
        case "End":
          target = maxScroll();
          event.preventDefault();
          start();
          return;
        default:
          return;
      }

      if (delta === null) return;
      event.preventDefault();
      target = clamp(target + delta, 0, maxScroll());
      start();
    };

    const onResize = () => {
      const limit = maxScroll();
      current = clamp(window.scrollY, 0, limit);
      target = clamp(target, 0, limit);
    };

    const onScroll = () => {
      if (rafId === null) {
        current = window.scrollY;
        target = current;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
