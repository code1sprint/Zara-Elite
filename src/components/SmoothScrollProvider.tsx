import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import type { LenisRef } from 'lenis/react';
import type Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

type ScrollTarget = number | string | HTMLElement;

type SmoothScrollApi = {
  lenis: Lenis | null;
  scrollTo: (
    target?: ScrollTarget,
    options?: { immediate?: boolean; offset?: number; duration?: number }
  ) => void;
  stop: () => void;
  start: () => void;
  refresh: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function SmoothScrollBridge({ children }: { children: ReactNode }) {
  const lenis = useLenis();

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;
    ScrollTrigger.refresh();
  }, [lenis]);

  const scrollTo = useCallback<SmoothScrollApi['scrollTo']>(
    (target = 0, options) => {
      const reduced = prefersReducedMotion();
      const immediate = Boolean(options?.immediate || reduced);

      if (!lenis) {
        const behavior: ScrollBehavior = immediate ? 'auto' : 'smooth';
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior });
          return;
        }
        const el =
          typeof target === 'string'
            ? document.querySelector<HTMLElement>(target)
            : target;
        el?.scrollIntoView({ behavior });
        return;
      }

      lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        immediate,
        duration: options?.duration ?? 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    },
    [lenis]
  );

  const stop = useCallback(() => {
    lenis?.stop();
  }, [lenis]);

  const start = useCallback(() => {
    lenis?.start();
  }, [lenis]);

  const refresh = useCallback(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
  }, [lenis]);

  const api = useMemo<SmoothScrollApi>(
    () => ({
      lenis: lenis ?? null,
      scrollTo,
      stop,
      start,
      refresh,
    }),
    [lenis, scrollTo, stop, start, refresh]
  );

  return (
    <SmoothScrollContext.Provider value={api}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    return {
      lenis: null,
      scrollTo: (target = 0, options) => {
        const behavior: ScrollBehavior = options?.immediate ? 'auto' : 'smooth';
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior });
          return;
        }
        if (typeof target === 'string') {
          document.querySelector(target)?.scrollIntoView({ behavior });
          return;
        }
        (target as HTMLElement).scrollIntoView({ behavior });
      },
      stop: () => {},
      start: () => {},
      refresh: () => {},
    } satisfies SmoothScrollApi;
  }
  return ctx;
}

/**
 * Root Lenis instance driven by the GSAP ticker (single RAF loop + ScrollTrigger sync).
 */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => {
      lenisRef.current?.lenis?.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.15,
        syncTouch: false,
      }}
    >
      <SmoothScrollBridge>{children}</SmoothScrollBridge>
    </ReactLenis>
  );
}
