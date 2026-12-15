import { useEffect, useRef, useState } from 'react';

export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(
  playKey: number,
  threshold = 0.02
): { ref: React.RefObject<T | null>; isVisible: boolean } {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setIsVisible(true);
    };

    const checkInViewport = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top <= vh * 1.1 && rect.bottom >= -50) {
        reveal();
      }
    };

    // Check right after layout paint
    const rafId = requestAnimationFrame(checkInViewport);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal();
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold, rootMargin: '80px 0px' }
      );
      observer.observe(el);
    }

    window.addEventListener('scroll', checkInViewport, { passive: true });
    window.addEventListener('resize', checkInViewport, { passive: true });

    // Failsafe guarantee so no section ever stays invisible in nested iframes
    const fallbackTimer = window.setTimeout(reveal, 1200);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', checkInViewport);
      window.removeEventListener('resize', checkInViewport);
      clearTimeout(fallbackTimer);
    };
  }, [playKey, threshold]);

  return { ref, isVisible };
}
