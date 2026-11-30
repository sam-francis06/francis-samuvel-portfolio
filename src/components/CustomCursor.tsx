import { useEffect, useRef, useState } from 'react';
import { dampValue, DEFAULT_RING_SIZE, type CursorMode } from '../utils/cursorPhysics';

interface CustomCursorProps {
  reducedMotion: boolean;
}

const INTERACTIVE_CONTROL_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not(:disabled)',
  'input[type="button"]:not(:disabled)',
  'input[type="submit"]:not(:disabled)',
  'input[type="reset"]:not(:disabled)',
  'input[type="checkbox"]:not(:disabled)',
  'input[type="radio"]:not(:disabled)',
  '[role="button"]',
  '[role="tab"]',
  '[role="link"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="option"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="switch"]',
  'label[for]',
  'select',
  'summary',
].join(', ');
const PROJECT_CARD_SELECTOR = '[data-testid="project-card"]';
const HOVER_RING_SCALE = 1.12;
const TEXT_INPUT_SELECTOR = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]), textarea, select, [role="textbox"], [contenteditable="true"]';

function resolveHoverTarget(target: EventTarget | null): {
  mode: CursorMode;
  element: HTMLElement | null;
} {
  if (!(target instanceof Element)) {
    return { mode: 'default', element: null };
  }

  const textEl = target.closest<HTMLElement>(TEXT_INPUT_SELECTOR);
  if (textEl) {
    return { mode: 'text', element: textEl };
  }

  const controlEl = target.closest<HTMLElement>(INTERACTIVE_CONTROL_SELECTOR);
  if (controlEl) {
    return { mode: 'button', element: controlEl };
  }

  const cardEl = target.closest<HTMLElement>(PROJECT_CARD_SELECTOR);
  if (cardEl) {
    return { mode: 'card', element: cardEl };
  }

  return { mode: 'default', element: null };
}

export default function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [isPressed, setIsPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  // Mutable animation state kept outside React renders for 60fps butter-smooth tracking
  const stateRef = useRef({
    pointerX: -120,
    pointerY: -120,
    dotX: -120,
    dotY: -120,
    ringX: -120,
    ringY: -120,
    ringWidth: DEFAULT_RING_SIZE,
    ringHeight: DEFAULT_RING_SIZE,
    borderRadius: 999,
    targetX: -120,
    targetY: -120,
    targetWidth: DEFAULT_RING_SIZE,
    targetHeight: DEFAULT_RING_SIZE,
    targetRadius: 999,
    mode: 'default' as CursorMode,
    visible: false,
    pressed: false,
  });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 768px)');
    const syncPointerSupport = () => setEnabled(media.matches);
    syncPointerSupport();

    media.addEventListener?.('change', syncPointerSupport);
    return () => media.removeEventListener?.('change', syncPointerSupport);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    let rafId = 0;
    let lastTime = performance.now();

    const syncTargetFromPointer = (clientX: number, clientY: number, eventTarget: EventTarget | null) => {
      const s = stateRef.current;
      s.pointerX = clientX;
      s.pointerY = clientY;

      if (!s.visible) {
        s.visible = true;
        s.dotX = clientX;
        s.dotY = clientY;
        s.ringX = clientX;
        s.ringY = clientY;
        setVisible(true);
      }

      const resolved = resolveHoverTarget(eventTarget);

      const hoverScale = resolved.mode === 'default' ? 1 : HOVER_RING_SCALE;
      s.targetX = clientX;
      s.targetY = clientY;
      s.targetWidth = DEFAULT_RING_SIZE * hoverScale;
      s.targetHeight = DEFAULT_RING_SIZE * hoverScale;
      s.targetRadius = 999;
      if (s.mode !== resolved.mode) {
        s.mode = resolved.mode;
        setMode(resolved.mode);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      syncTargetFromPointer(event.clientX, event.clientY, event.target);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      stateRef.current.pressed = true;
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      stateRef.current.pressed = false;
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      stateRef.current.visible = false;
      stateRef.current.mode = 'default';
      setVisible(false);
      setMode('default');
    };

    const handleScroll = () => {
      const s = stateRef.current;
      if (!s.visible || s.pointerX < 0 || s.pointerY < 0) return;
      const underPointer = document.elementFromPoint(s.pointerX, s.pointerY);
      syncTargetFromPointer(s.pointerX, s.pointerY, underPointer);
    };

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const s = stateRef.current;

      // Precision inner dot follows the actual pointer position
      const dotTargetX = s.pointerX;
      const dotTargetY = s.pointerY;

      s.dotX = dampValue(s.dotX, dotTargetX, 34, dt);
      s.dotY = dampValue(s.dotY, dotTargetY, 34, dt);

      // Round halo follows the pointer with a soft spring
      s.ringX = dampValue(s.ringX, s.targetX, 15, dt);
      s.ringY = dampValue(s.ringY, s.targetY, 15, dt);
      s.ringWidth = dampValue(s.ringWidth, s.targetWidth, 14, dt);
      s.ringHeight = dampValue(s.ringHeight, s.targetHeight, 14, dt);
      s.borderRadius = dampValue(s.borderRadius, s.targetRadius, 14, dt);

      const pressScale = s.pressed ? 0.96 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${s.dotX}px, ${s.dotY}px, 0) translate(-50%, -50%) scale(${
          s.pressed ? 0.88 : 1
        })`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${s.ringX}px, ${s.ringY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
        ringRef.current.style.width = `${s.ringWidth}px`;
        ringRef.current.style.height = `${s.ringHeight}px`;
        ringRef.current.style.borderRadius = `${s.borderRadius}px`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      data-testid="custom-cursor"
      data-cursor-mode={mode}
      data-visible={visible ? 'true' : 'false'}
      data-pressed={isPressed ? 'true' : 'false'}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Consistent round cursor halo */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center will-change-transform transition-[background-color,border-color,box-shadow] duration-200 ${
          mode === 'button'
            ? 'border border-[#A09B99]/80 bg-[#A09B99]/[0.10] shadow-[0_0_24px_-4px_rgba(160,155,153,0.42)]'
            : mode === 'card'
              ? 'border border-[#A09B99]/70 bg-[#0D0C0C]/92 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.92),0_0_22px_-6px_rgba(160,155,153,0.32)]'
              : mode === 'text'
                ? 'border border-[#A09B99]/90 bg-[#A09B99]/80'
                : 'border border-[#766F69]/65 bg-[#A09B99]/[0.02]'
        }`}
        style={{
          width: `${DEFAULT_RING_SIZE}px`,
          height: `${DEFAULT_RING_SIZE}px`,
          borderRadius: '999px',
        }}
      >
      </div>

      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full will-change-transform transition-[background-color,box-shadow] duration-150 ${
          mode === 'button'
            ? 'bg-[#D6D1CE] shadow-[0_0_12px_rgba(160,155,153,0.9)]'
            : 'bg-[#A09B99] shadow-[0_0_8px_rgba(160,155,153,0.65)]'
        }`}
      />
    </div>
  );
}
