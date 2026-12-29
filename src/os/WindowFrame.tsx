import React, { useCallback, useEffect, useRef } from 'react';
import { APPS } from './data';
import { PixelIcon } from './pixel';
import { useOS, type WinState } from './store';

const TASKBAR = 44;

/**
 * Follows a drag at most once per frame. `onMove` styles the element directly;
 * `onEnd` saves the result to the store, so React renders once per drag.
 */
function trackPointer(
  e: React.PointerEvent,
  onMove: (dx: number, dy: number) => void,
  onEnd: () => void,
) {
  const { clientX, clientY, pointerId } = e;
  let dx = 0;
  let dy = 0;
  let frame = 0;
  const flush = () => {
    frame = 0;
    onMove(dx, dy);
  };
  const move = (ev: PointerEvent) => {
    if (ev.pointerId !== pointerId) return;
    dx = ev.clientX - clientX;
    dy = ev.clientY - clientY;
    if (!frame) frame = requestAnimationFrame(flush);
  };
  const end = (ev: PointerEvent) => {
    if (ev.pointerId !== pointerId) return;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    window.removeEventListener('pointercancel', end);
    if (frame) {
      cancelAnimationFrame(frame);
      flush();
    }
    onEnd();
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

function GlyphMin() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10">
      <rect x="1" y="7" width="8" height="2" fill="#000" />
    </svg>
  );
}
function GlyphMax() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10">
      <rect x="1" y="1" width="8" height="8" fill="none" stroke="#000" strokeWidth="2" />
    </svg>
  );
}
function GlyphClose() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10">
      <line x1="0" y1="0" x2="10" y2="10" stroke="#000" strokeWidth="2" />
      <line x1="10" y1="0" x2="0" y2="10" stroke="#000" strokeWidth="2" />
    </svg>
  );
}

export default function WindowFrame({
  win,
  children,
}: {
  win: WinState;
  children: React.ReactNode;
}) {
  const { state, focusApp, closeApp, minimizeApp, toggleMax, moveWin, resizeWin } = useOS();
  const def = APPS[win.id];
  const ref = useRef<HTMLDivElement>(null);
  const isActive = state.active === win.id;

  const clampX = useCallback((x: number, w: number) => {
    const vw = window.innerWidth;
    return Math.min(Math.max(x, 40 - w), vw - 60);
  }, []);
  const clampY = useCallback((y: number) => {
    const vh = window.innerHeight - TASKBAR;
    return Math.min(Math.max(y, 0), vh - 40);
  }, []);

  const onDragStart = (e: React.PointerEvent) => {
    if (win.max) return;
    if ((e.target as HTMLElement).closest('.tb-btn')) return;
    e.preventDefault();
    focusApp(win.id);
    const el = ref.current!;
    let x = win.x;
    let y = win.y;
    trackPointer(
      e,
      (dx, dy) => {
        x = clampX(win.x + dx, win.w);
        y = clampY(win.y + dy);
        el.style.transform = `translate3d(${x - win.x}px, ${y - win.y}px, 0)`;
      },
      () => {
        el.style.transform = '';
        if (x !== win.x || y !== win.y) moveWin(win.id, x, y);
      },
    );
  };

  const onResizeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    focusApp(win.id);
    const el = ref.current!;
    let w = win.w;
    let h = win.h;
    trackPointer(
      e,
      (dx, dy) => {
        w = Math.max(260, win.w + dx);
        h = Math.max(180, win.h + dy);
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
      },
      () => {
        if (w !== win.w || h !== win.h) resizeWin(win.id, w, h);
      },
    );
  };

  useEffect(() => {
    const el = ref.current;
    if (isActive && el && !win.max) {
      // ensure focused window is reachable
      const r = el.getBoundingClientRect();
      if (r.top < -20 || r.left < -r.width + 80) {
        moveWin(win.id, clampX(win.x, win.w), clampY(win.y));
      }
    }
  }, [isActive, win.id, win.x, win.y, win.w, win.max, moveWin, clampX, clampY]);

  if (win.min) return null;

  return (
    <div
      ref={ref}
      className="win95-window"
      role="dialog"
      aria-label={def.title}
      style={{
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.z,
        // Percentages keep a maximized window fitted when the screen rotates or resizes.
        ...(win.max
          ? { left: 0, top: 0, width: '100%', height: '100%', borderWidth: 0, boxShadow: 'none' }
          : null),
      }}
      onPointerDown={() => focusApp(win.id)}
    >
      <div
        className={`titlebar${isActive ? ' active' : ''}`}
        style={{ cursor: win.max ? 'default' : 'grab' }}
        onPointerDown={onDragStart}
        onDoubleClick={() => toggleMax(win.id)}
      >
        <span className="tb-icon">
          <PixelIcon name={def.icon} size={18} />
        </span>
        <span className="tb-title">{def.title}</span>
        <span className="tb-controls">
          <button
            className="tb-btn"
            aria-label={`Minimize ${def.title}`}
            onClick={() => minimizeApp(win.id)}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <GlyphMin />
          </button>
          <button
            className="tb-btn"
            aria-label={`${win.max ? 'Restore' : 'Maximize'} ${def.title}`}
            onClick={() => toggleMax(win.id)}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <GlyphMax />
          </button>
          <button
            className="tb-btn close"
            aria-label={`Close ${def.title}`}
            onClick={() => closeApp(win.id)}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <GlyphClose />
          </button>
        </span>
      </div>
      <div className="win-body">{children}</div>
      {!win.max && <div className="resize-handle" onPointerDown={onResizeStart} aria-hidden="true" />}
    </div>
  );
}
