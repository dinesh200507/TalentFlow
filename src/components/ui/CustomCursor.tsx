import React, { useEffect, useRef, useState } from 'react';

type CursorState = {
  x: number;
  y: number;
  visible: boolean;
  interactive: boolean;
};

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  'input',
  'select',
  'textarea',
  '[role="button"]',
  '[draggable="true"]',
  '.draggable'
].join(',');

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const rafRef = useRef<number | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const targetXRef = useRef(0);
  const targetYRef = useRef(0);
  const posXRef = useRef(0);
  const posYRef = useRef(0);

  const [state, setState] = useState<CursorState>({ x: 0, y: 0, visible: false, interactive: false });

  useEffect(() => {
    const rootEl = document.documentElement;
    rootEl.classList.add('has-custom-cursor');
    return () => {
      rootEl.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      targetXRef.current = e.clientX;
      targetYRef.current = e.clientY;
      const target = e.target as Element | null;
      const isInteractive = !!target && !!(target.closest && target.closest(INTERACTIVE_SELECTOR));
      setState((prev) => ({ ...prev, visible: true, interactive: isInteractive }));
    };

    const handleMouseEnter = () => setState((prev) => ({ ...prev, visible: true }));
    const handleMouseLeave = () => setState((prev) => ({ ...prev, visible: false }));

    const handlePointerDown = (e: PointerEvent) => {
      // Ripple effect
      const body = document.body;
      const ripple = document.createElement('span');
      ripple.className = 'tf-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      body.appendChild(ripple);
      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove as any);
      window.removeEventListener('mouseenter', handleMouseEnter as any);
      window.removeEventListener('mouseleave', handleMouseLeave as any);
      window.removeEventListener('pointerdown', handlePointerDown as any);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      // No RAF animation, snap to target
      const snap = () => {
        const cursor = cursorRef.current;
        if (!cursor) return;
        cursor.style.transform = `translate3d(${targetXRef.current}px, ${targetYRef.current}px, 0)`;
      };
      const id = window.setInterval(snap, 16);
      return () => window.clearInterval(id);
    }

    const ease = 0.18; // smoothing factor
    const animate = () => {
      posXRef.current += (targetXRef.current - posXRef.current) * ease;
      posYRef.current += (targetYRef.current - posYRef.current) * ease;
      const cursor = cursorRef.current;
      if (cursor) {
        cursor.style.transform = `translate3d(${posXRef.current}px, ${posYRef.current}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion]);

  const className = [
    'tf-cursor',
    state.visible ? 'tf-cursor--visible' : 'tf-cursor--hidden',
    state.interactive ? 'tf-cursor--interactive' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return <div ref={cursorRef} className={className} aria-hidden="true" style={{ pointerEvents: 'none' }} />;
};

export default CustomCursor;










