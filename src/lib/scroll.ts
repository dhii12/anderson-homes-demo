import Lenis from 'lenis';

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

export function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  return {
    p: clamp(-rect.top / Math.max(1, rect.height - vh)),
    rect,
    vh,
  };
}

type FrameCallback = (time: number) => void;

const subscribers = new Set<FrameCallback>();
let lenisInstance: Lenis | null = null;
let rafId = 0;
let activeCount = 0;

export function startScroll(): () => void {
  activeCount++;
  if (activeCount === 1) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      lenisInstance = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.92,
      });
    }

    const loop = (time: number) => {
      lenisInstance?.raf(time);
      subscribers.forEach((fn) => fn(time));
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  return () => {
    activeCount--;
    if (activeCount <= 0) {
      activeCount = 0;
      cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
      lenisInstance = null;
    }
  };
}

export function onFrame(fn: FrameCallback): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export function drive(
  section: HTMLElement,
  render: (p: number, rect: DOMRect, vh: number) => void,
): () => void {
  let last = -1;
  // Render initial frame synchronously so first paint & reduced motion are always accurate
  const initial = pinProgress(section);
  last = initial.p;
  render(initial.p, initial.rect, initial.vh);

  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return;
    if (Math.abs(p - last) < 0.00005) return;
    last = p;
    render(p, rect, vh);
  });
}

export function scrollToTarget(hashOrY: string | number): void {
  const target =
    typeof hashOrY === 'number'
      ? hashOrY
      : (document.querySelector(hashOrY) as HTMLElement | null);
  if (target == null) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.35 });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'auto' });
  } else {
    target.scrollIntoView({ behavior: 'auto' });
  }
}

export function pauseScroll(paused: boolean): void {
  if (!lenisInstance) return;
  if (paused) lenisInstance.stop();
  else lenisInstance.start();
}
