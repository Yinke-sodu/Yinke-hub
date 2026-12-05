"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export type Falloff = "linear" | "exponential" | "gaussian";

interface VariableProximityProps {
  label: string;
  fromFontVariationSettings?: string;
  toFontVariationSettings?: string;
  containerRef?: HTMLElement | null;
  radius?: number;
  falloff?: Falloff;
  smoothing?: number;
  fromColor?: string;
  toColor?: string;
  scale?: number;
  lift?: number;
  idleWave?: boolean;
  className?: string;
}

const GAUSSIAN_EDGE = Math.exp(-2);
const WAVE_PERIOD = 3.2;
const WAVE_PEAK = 0.7;

const parseSettings = (settings: string) =>
  new Map(
    settings
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const [name, value] = part.split(/\s+/);
        return [name.replace(/['"]/g, ""), parseFloat(value)] as [string, number];
      })
  );

const strengthAt = (distance: number, radius: number, falloff: Falloff) => {
  if (distance >= radius) return 0;
  const norm = 1 - distance / radius;
  switch (falloff) {
    case "exponential":
      return norm * norm;
    case "gaussian":
      return (Math.exp(-2 * (distance / radius) ** 2) - GAUSSIAN_EDGE) / (1 - GAUSSIAN_EDGE);
    case "linear":
    default:
      return norm;
  }
};

export function VariableProximity({
  label,
  fromFontVariationSettings = "'wght' 400, 'opsz' 9",
  toFontVariationSettings = "'wght' 1000, 'opsz' 40",
  containerRef = null,
  radius = 120,
  falloff = "linear",
  smoothing = 0.2,
  fromColor,
  toColor,
  scale = 1,
  lift = 0,
  idleWave = false,
  className = "",
}: VariableProximityProps) {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const axes = Array.from(parseSettings(fromFontVariationSettings).entries()).map(([axis, fromValue]) => ({
      axis,
      fromValue,
      toValue: parseSettings(toFontVariationSettings).get(axis) ?? fromValue,
    }));

    const letterRefsArr = letterRefs.current;
    const letters = letterRefsArr.filter((l): l is HTMLSpanElement => Boolean(l));
    const targets: number[] = new Array(letters.length).fill(0);
    const levels: number[] = new Array(letters.length).fill(0);
    const anchors: { x: number; y: number }[] = [];
    const written: string[] = [];
    const painted: string[] = [];
    const moved: string[] = [];

    const state = { pointer: { x: 0, y: 0, active: false } };
    const tinted = Boolean(fromColor || toColor);
    const restColor = fromColor || "currentColor";
    const nearColor = toColor || "currentColor";
    const growth = (Number(scale) || 1) - 1;
    const rise = Number(lift) || 0;
    const transformed = growth !== 0 || rise !== 0;
    const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const waving = idleWave && !reduced;

    let frame = 0;
    let lastTime = 0;
    let dirty = true;
    let nearAny = false;
    let lastNear = -Infinity;
    let waveMix = 0;
    let span = 220;
    let visible = true;

    letters.forEach((letter) => {
      if (!letter) return;
      if (!tinted) letter.style.color = "";
      if (!transformed) letter.style.transform = "";
      letter.style.fontVariationSettings = fromFontVariationSettings;
    });

    const settingsAt = (level: number) =>
      axes
        .map(({ axis, fromValue, toValue }) => `'${axis}' ${fromValue + (toValue - fromValue) * level}`)
        .join(", ");

    const measureAnchors = () => {
      let left = Infinity;
      let top = Infinity;
      let right = -Infinity;
      letters.forEach((letter, index) => {
        const rect = letter.getBoundingClientRect();
        anchors[index] = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        left = Math.min(left, rect.left);
        top = Math.min(top, rect.top);
        right = Math.max(right, rect.right);
      });
      anchors.forEach((anchor) => {
        anchor.x -= left;
        anchor.y -= top;
      });
      span = Math.max(220, (right - left) * 0.85);
    };

    const measure = () => {
      targets.length = letters.length;
      targets.fill(0);
      nearAny = false;
      if (!state.pointer.active) return;

      const area = containerRef?.getBoundingClientRect();
      if (area) {
        const dx = Math.max(area.left - state.pointer.x, 0, state.pointer.x - area.right);
        const dy = Math.max(area.top - state.pointer.y, 0, state.pointer.y - area.bottom);
        if (dx * dx + dy * dy >= radius * radius) return;
      }

      letters.forEach((letter, index) => {
        const rect = letter.getBoundingClientRect();
        const distance = Math.hypot(
          state.pointer.x - (rect.left + rect.width / 2),
          state.pointer.y - (rect.top + rect.height / 2)
        );
        targets[index] = strengthAt(distance, radius, falloff);
        if (targets[index] > 0) nearAny = true;
      });
    };

    const waveAt = (index: number, time: number) => {
      const anchor = anchors[index];
      if (!anchor) return 0;
      const phase = ((anchor.x + anchor.y * 0.6) / span - time / WAVE_PERIOD) * Math.PI * 2;
      return WAVE_PEAK * ((1 + Math.cos(phase)) / 2) ** 2.2;
    };

    const tick = (now: number) => {
      frame = 0;
      const delta = lastTime ? Math.min(now - lastTime, 64) : 16;
      lastTime = now;

      if (dirty) {
        measure();
        dirty = false;
      }

      if (nearAny) lastNear = now;
      const idle = waving && visible && !nearAny && now - lastNear > 500;
      const goal = idle ? 1 : 0;
      waveMix += (goal - waveMix) * (1 - Math.exp(-delta / 600));
      if (Math.abs(goal - waveMix) < 0.002) waveMix = goal;

      const ease = smoothing > 0 ? 1 - Math.exp(-delta / (smoothing * 400)) : 1;
      const time = now / 1000;
      let settling = false;

      letters.forEach((letter, index) => {
        let target = targets[index] ?? 0;
        if (waveMix > 0) target = Math.max(target, waveMix * waveAt(index, time));
        const current = levels[index] ?? 0;
        let next = current + (target - current) * ease;
        if (Math.abs(target - next) < 0.002) {
          next = target;
        } else {
          settling = true;
        }
        levels[index] = next;

        const settings = next === 0 ? fromFontVariationSettings : settingsAt(next);
        if (written[index] !== settings) {
          written[index] = settings;
          letter.style.fontVariationSettings = settings;
        }

        if (tinted) {
          const paint =
            next === 0
              ? fromColor || ""
              : `color-mix(in oklab, ${restColor} ${((1 - next) * 100).toFixed(1)}%, ${nearColor})`;
          if (painted[index] !== paint) {
            painted[index] = paint;
            letter.style.color = paint;
          }
        }

        if (transformed) {
          const shift =
            next === 0
              ? ""
              : `translateY(${(-rise * next).toFixed(3)}em) scale(${(1 + growth * next).toFixed(3)})`;
          if (moved[index] !== shift) {
            moved[index] = shift;
            letter.style.transform = shift;
          }
        }
      });

      if (settling || waveMix > 0 || (waving && visible && !nearAny)) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handleMove = (x: number, y: number) => {
      state.pointer.x = x;
      state.pointer.y = y;
      state.pointer.active = true;
      schedule();
    };
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const handleTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handleMove(t.clientX, t.clientY);
    };
    const handleLeave = () => {
      state.pointer.active = false;
      schedule();
    };

    const rootEl = document.documentElement;
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleLeave);
    window.addEventListener("touchcancel", handleLeave);
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", () => {
      measureAnchors();
      schedule();
    });
    rootEl.addEventListener("mouseleave", handleLeave);

    let io: IntersectionObserver | null = null;
    if (waving && rootRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
        schedule();
      });
      io.observe(rootRef.current);
    }
    if (waving) document.fonts?.ready.then(() => { measureAnchors(); schedule(); });

    if (waving) measureAnchors();
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleLeave);
      window.removeEventListener("touchcancel", handleLeave);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      rootEl.removeEventListener("mouseleave", handleLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [label, fromFontVariationSettings, toFontVariationSettings, radius, falloff, smoothing, fromColor, toColor, scale, lift, idleWave]);

  return (
    <span ref={rootRef} className={`variable-proximity ${className}`} style={{ display: "inline" } as CSSProperties}>
      {label.split("").map((char, i) => (
        <span
          key={i}
          ref={(el) => { letterRefs.current[i] = el; }}
          style={{
            display: "inline-block",
            fontVariationSettings: fromFontVariationSettings,
            color: fromColor || undefined,
            transformOrigin: "50% 80%",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
