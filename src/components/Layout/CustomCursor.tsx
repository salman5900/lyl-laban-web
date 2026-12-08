import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const INTERACTIVE =
  'a, button, summary, label[for], [role="tab"], [role="radio"], [role="button"], select';
const TEXT_ENTRY = 'input, textarea, [contenteditable="true"]';

/** Three fan lines echo the splash marks beside the Lyl Laban logo. */
const SPLASH_ANGLES = [-148, -90, -32];

function burst(x: number, y: number) {
  SPLASH_ANGLES.forEach((deg, i) => {
    const el = document.createElement('span');
    el.setAttribute('aria-hidden', 'true');
    Object.assign(el.style, {
      position: 'fixed',
      left: '0',
      top: '0',
      width: '15px',
      height: '7px',
      borderRadius: '100% 0 100% 0',
      background: '#1866B7',
      border: '1.5px solid #F7F8E9',
      boxSizing: 'border-box',
      pointerEvents: 'none',
      zIndex: '301',
      willChange: 'transform, opacity',
    });
    document.body.appendChild(el);

    const rad = (deg * Math.PI) / 180;
    const dist = 36 + i * 3;
    const tx = x + Math.cos(rad) * dist;
    const ty = y + Math.sin(rad) * dist;

    const anim = el.animate(
      [
        { transform: `translate(${x - 7}px, ${y - 3}px) rotate(${deg}deg) scale(0.4)`, opacity: 1 },
        { transform: `translate(${tx - 7}px, ${ty - 3}px) rotate(${deg}deg) scale(1.1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${tx - 7}px, ${ty - 3}px) rotate(${deg}deg) scale(0.7)`, opacity: 0 },
      ],
      { duration: 560, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', delay: i * 30, fill: 'both' },
    );
    anim.onfinish = () => el.remove();
  });
}

/**
 * Milk-drop pointer: a droplet whose sharp corner is the hotspot, a trailing ring that swells over
 * links and buttons, and a three-line splash on click. Fine pointers only; text fields keep the I-beam.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add('lyl-cursor');

    const drop = dropRef.current;
    const ring = ringRef.current;
    if (!drop || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let shown = false;
    let hovering = false;
    let typing = false;
    let pressed = false;
    let raf = 0;

    const paintDrop = () => {
      const scale = pressed ? 0.82 : hovering ? 1.22 : 1;
      drop.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(${scale})`;
    };

    const tick = () => {
      const k = prefersReducedMotion ? 1 : 0.16;
      rx += (mx - rx) * k;
      ry += (my - ry) * k;
      const scale = pressed ? 0.8 : hovering ? 1.9 : 1;
      ring.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${scale})`;
      raf = window.requestAnimationFrame(tick);
    };

    const setVisible = (on: boolean) => {
      const show = on && !typing;
      drop.style.opacity = show ? '1' : '0';
      ring.style.opacity = show ? '1' : '0';
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        setVisible(true);
      }
      paintDrop();
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      typing = Boolean(t?.closest(TEXT_ENTRY));
      hovering = Boolean(t?.closest(INTERACTIVE));
      ring.dataset.hover = hovering ? 'true' : 'false';
      setVisible(shown);
      paintDrop();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressed = true;
      paintDrop();
      if (!prefersReducedMotion && !typing) burst(e.clientX, e.clientY);
    };
    const onUp = () => {
      pressed = false;
      paintDrop();
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(shown);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      root.classList.remove('lyl-cursor');
    };
  }, [enabled, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-cursor-ring="true"
        className="lyl-cursor-ring pointer-events-none fixed left-0 top-0 z-[299] h-9 w-9 rounded-full opacity-0"
      />
      <div
        ref={dropRef}
        aria-hidden="true"
        data-cursor-drop="true"
        className="lyl-cursor-drop pointer-events-none fixed left-0 top-0 z-[300] h-[18px] w-[18px] opacity-0"
      />
    </>
  );
}
