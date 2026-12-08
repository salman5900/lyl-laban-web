import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { assetUrl } from '@/lib/assetUrl';

/** Pause on the finished mark before the curtain lifts. */
const HOLD_AFTER_VIDEO_MS = 520;
/** Never let a stalled or blocked video trap the visitor behind the curtain. */
const FAILSAFE_MS = 7000;

/**
 * Launch-only welcome: the Lyl Laban mark writes itself on a Milk Cream curtain, then the curtain lifts.
 * Mounted once at the app root so route changes never replay it.
 *
 * The clip is cropped, speed-lifted and its paper ground pushed to pure white at encode time,
 * so `mix-blend-mode: multiply` lands it exactly on the curtain colour with no visible frame edge.
 */
export function WelcomeCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  const dismiss = useCallback(() => setVisible(false), []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const failsafe = window.setTimeout(dismiss, FAILSAFE_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReducedMotion, dismiss]);

  const handleEnded = () => {
    window.setTimeout(dismiss, HOLD_AFTER_VIDEO_MS);
  };

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="welcome-curtain"
          aria-hidden="true"
          data-welcome-curtain="true"
          onClick={dismiss}
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#F7F8E9] select-none"
        >
          <video
            data-welcome-video="true"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleEnded}
            onError={dismiss}
            style={{ mixBlendMode: 'multiply' }}
            className="block w-[min(68vw,340px)] sm:w-[min(52vw,420px)] max-h-[42svh] object-contain"
          >
            <source src={assetUrl('assets/welcome/lyl-laban-welcome.webm')} type="video/webm" />
            <source src={assetUrl('assets/welcome/lyl-laban-welcome.mp4')} type="video/mp4" />
          </video>

          <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold tracking-[0.14em] uppercase text-[#5F4336]">
            Tap or press Esc to skip
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
