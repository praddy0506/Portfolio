import { memo, useCallback, useRef, useState } from 'react';
import About from '../apps/About';
import Contact from '../apps/Contact';
import Experience from '../apps/Experience';
import Notepad from '../apps/Notepad';
import Projects from '../apps/Projects';
import Skills from '../apps/Skills';
import Terminal from '../apps/Terminal';
import Trash from '../apps/Trash';
import { APPS, DESKTOP_ICONS, README_TEXT, RESUME_TEXT, type AppId } from './data';
import { PixelIcon } from './pixel';
import { useOS } from './store';
import WindowFrame from './WindowFrame';

const AppBody = memo(function AppBody({ id }: { id: AppId }) {
  switch (id) {
    case 'about':
      return <About />;
    case 'projects':
      return <Projects />;
    case 'skills':
      return <Skills />;
    case 'experience':
      return <Experience />;
    case 'terminal':
      return <Terminal />;
    case 'contact':
      return <Contact />;
    case 'resume':
      return <Notepad text={RESUME_TEXT} downloadable />;
    case 'readme':
      return <Notepad text={README_TEXT} />;
    case 'trash':
      return <Trash />;
  }
});

export default function Desktop() {
  const { state, openApp, focusApp, toggleStart } = useOS();
  const [selected, setSelected] = useState<AppId | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  const onBgPointerDown = useCallback((e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.desk-icon, .win95-window, .start-menu')) return;
    setSelected(null);
    toggleStart(false);
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const sx = e.clientX - r.left;
    const sy = e.clientY - r.top;
    const move = (ev: PointerEvent) => {
      const cx = ev.clientX - r.left;
      const cy = ev.clientY - r.top;
      // Styled directly: re-rendering the desktop on every move is slow.
      const m = marqueeRef.current;
      if (!m) return;
      m.style.display = 'block';
      m.style.left = `${Math.min(sx, cx)}px`;
      m.style.top = `${Math.min(sy, cy)}px`;
      m.style.width = `${Math.abs(cx - sx)}px`;
      m.style.height = `${Math.abs(cy - sy)}px`;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (marqueeRef.current) marqueeRef.current.style.display = 'none';
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }, [toggleStart]);

  return (
    <div className="desktop" ref={ref} onPointerDown={onBgPointerDown}>
      <div className="desktop-icons">
        {DESKTOP_ICONS.map(({ app, label }) => (
          <button
            key={app}
            className={`desk-icon${selected === app ? ' selected' : ''}`}
            onPointerDown={(e) => {
              e.stopPropagation();
              touchRef.current = e.pointerType === 'touch';
              setSelected(app);
            }}
            onClick={() => {
              setSelected(app);
              // Phones and tablets open with a single tap.
              if (touchRef.current) openApp(app);
            }}
            onDoubleClick={() => openApp(app)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') openApp(app);
            }}
            aria-label={`${label}${selected === app ? ' (selected)' : ''} — press Enter or double-click to open`}
          >
            <span className="di-img">
              <PixelIcon name={APPS[app].icon} />
            </span>
            <span className="di-label">{label}</span>
          </button>
        ))}
      </div>

      {state.windows.map((w) => (
        <WindowFrame key={w.id} win={w}>
          <div
            style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
            onPointerDown={() => focusApp(w.id)}
          >
            <AppBody id={w.id} />
          </div>
        </WindowFrame>
      ))}

      <div className="marquee" ref={marqueeRef} />
    </div>
  );
}
