import { useEffect, useState } from 'react';
import { APPS } from './data';
import { PixelIcon } from './pixel';
import { useOS } from './store';

function clockText() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// Holds the displayed text, so the taskbar only re-renders when the minute changes.
function useClock() {
  const [now, setNow] = useState(clockText);
  useEffect(() => {
    const t = setInterval(() => setNow(clockText()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export default function Taskbar() {
  const { state, openApp, focusApp, minimizeApp, toggleStart, setPhase, launchBalloons } = useOS();
  const clock = useClock();

  const menu = [
    { app: 'about' as const, sub: 'The developer behind the OS' },
    { app: 'projects' as const, sub: 'Selected work, 2023—2026' },
    { app: 'skills' as const, sub: 'Stack & proficiency' },
    { app: 'experience' as const, sub: 'Where the years went' },
    { app: 'terminal' as const, sub: 'DOS-flavoured command line' },
    { app: 'contact' as const, sub: 'Say hello' },
    { app: 'resume' as const, sub: 'Plain-text CV, downloads' },
  ];

  return (
    <>
      {state.startOpen && (
        <div className="start-menu raised" role="menu" aria-label="Start menu">
          <div className="start-banner" aria-hidden="true">
            <span>Pradeepkumar Portfolio</span>
          </div>
          <div className="start-items">
            {menu.map(({ app, sub }) => (
              <button key={app} className="start-item" role="menuitem" onClick={() => openApp(app)}>
                <span className="start-ico">
                  <PixelIcon name={APPS[app].icon} size={26} />
                </span>
                <span className="start-label">
                  <strong>{APPS[app].title.split(' — ')[0]}</strong>
                  <span className="start-sub">{sub}</span>
                </span>
              </button>
            ))}
            <div className="start-sep" />
            <button className="start-item" role="menuitem" onClick={launchBalloons}>
              <span className="start-ico">
                <PixelIcon name="balloon" size={26} />
              </span>
              <span className="start-label">
                <strong>Release balloons</strong>
                <span className="start-sub">An important productivity feature</span>
              </span>
            </button>
            <div className="start-sep" />
            <button className="start-item" role="menuitem" onClick={() => setPhase('shutdown')}>
              <span className="start-ico">
                <PixelIcon name="shutdown" size={26} />
              </span>
              <span className="start-label">
                <strong>Shut Down…</strong>
                <span className="start-sub">It's been real</span>
              </span>
            </button>
          </div>
        </div>
      )}

      <nav className="taskbar" aria-label="Taskbar">
        <button
          className={`btn95 primary${state.startOpen ? ' pressed' : ''}`}
          style={{ fontWeight: 700, padding: '0 14px', height: 34 }}
          onClick={() => toggleStart(!state.startOpen)}
          aria-expanded={state.startOpen}
          aria-haspopup="menu"
        >
          <PixelIcon name="logo" size={20} />
          Start
        </button>

        <div style={{ width: 2, height: 26, borderLeft: '1px solid var(--shadow)', borderRight: '1px solid var(--highlight)' }} />

        {state.windows.map((w) => {
          const def = APPS[w.id];
          const isActive = state.active === w.id && !w.min;
          return (
            <button
              key={w.id}
              className={`btn95 task-btn${isActive ? ' active-window' : ''}`}
              onClick={() => {
                if (w.min) {
                  focusApp(w.id);
                } else if (isActive) {
                  minimizeApp(w.id);
                } else {
                  focusApp(w.id);
                }
              }}
              aria-pressed={isActive}
              title={def.title}
            >
              <PixelIcon name={def.icon} size={18} />
              <span className="tb-text">{def.title.split(' — ')[0]}</span>
            </button>
          );
        })}

        <div className="tray" aria-label="System tray">
          <span title="Network: online">▲</span>
          <span style={{ marginLeft: 6 }}>{clock}</span>
        </div>
      </nav>
    </>
  );
}
