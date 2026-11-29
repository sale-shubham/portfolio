"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";

const INTERACTIVE = 'a[href], button, [role="button"], label, select, summary, [data-cursor]';
const TEXT_INPUT =
  'input:not([type="checkbox"], [type="radio"], [type="submit"], [type="button"], [type="range"], [type="color"]), textarea, [contenteditable="true"]';

/** A ring that trails the real mouse cursor. Only for mouse users who have not asked for less motion. */
export function CursorFollower() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const outer = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = outer.current;
    const el = ring.current;
    const text = label.current;
    if (!enabled || !box || !el || !text) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let seen = false;

    const draw = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      box.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      // Stop once the ring has caught up, so nothing runs while idle.
      if (Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    const show = (visible: boolean) => {
      box.style.opacity = visible ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        // First move: jump straight there instead of sliding in from the corner.
        seen = true;
        pos.x = target.x;
        pos.y = target.y;
      }
      show(true);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const t = e.target;
      const labelled = t.closest<HTMLElement>("[data-cursor-label]");
      let state = "idle";
      if (labelled) state = "label";
      else if (t.closest(TEXT_INPUT)) state = "text";
      else if (t.closest(INTERACTIVE)) state = "link";
      if (labelled) text.textContent = labelled.dataset.cursorLabel ?? "";
      el.dataset.state = state;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") el.dataset.pressed = "";
    };
    const onUp = () => delete el.dataset.pressed;

    // Hide when the mouse leaves the window; the next move shows it again.
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget === null) show(false);
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("pointerout", onOut);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("pointerout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={outer}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[400]"
      style={{ opacity: 0, transition: "opacity 0.25s ease", willChange: "transform" }}
    >
      <div ref={ring} className="cursor-ring" data-state="idle">
        <span ref={label} className="cursor-ring-label" />
      </div>
    </div>
  );
}
