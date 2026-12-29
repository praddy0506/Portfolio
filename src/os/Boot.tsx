import { useEffect, useMemo, useState } from 'react';
import { useOS } from './store';

const POST_LINES = [
  'PRADEEP PORTFOLIO v4.2.1 — Power-On Self-Test',
  'Copyright (C) 2026, Pradeep Kumar',
  '',
  'Main Processor    : React 19.1 @ 3.40GHz',
  'Memory Test       : 65536K OK',
  'Keyboard          : detected',
  'Mouse             : PS/2, 2 buttons',
  'Display           : 1024x768, 32-bit true color',
  'Disk 0            : PORTFOLIO.DRV ......... OK',
  'Disk 1            : PROJECTS.EXE .......... OK',
  'Network           : handshake with recruiter ... 200 OK',
  '',
  'Starting PRADEEP PORTFOLIO ...',
];

// Focus the boot screen so "press any key" works straight away.
const focusOnMount = (el: HTMLDivElement | null) => el?.focus();

const SEGMENTS = 14;

export default function Boot() {
  const { setPhase } = useOS();
  const [lineIdx, setLineIdx] = useState(0);
  const [stage, setStage] = useState<'post' | 'logo'>('post');
  const [segs, setSegs] = useState(0);
  const [done, setDone] = useState(false);
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // type POST lines
  useEffect(() => {
    if (stage !== 'post') return;
    if (reduced) {
      setLineIdx(POST_LINES.length);
      setStage('logo');
      return;
    }
    if (lineIdx >= POST_LINES.length) {
      const t = setTimeout(() => setStage('logo'), 120);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLineIdx((i) => i + 1), lineIdx === 0 ? 120 : 35);
    return () => clearTimeout(t);
  }, [lineIdx, stage, reduced]);

  // logo + loading bar
  useEffect(() => {
    if (stage !== 'logo') return;
    if (reduced) {
      setSegs(SEGMENTS);
      setDone(true);
      return;
    }
    if (segs >= SEGMENTS) {
      setDone(true);
      const t = setTimeout(() => setPhase('desktop'), 200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setSegs((s) => s + 1), 40);
    return () => clearTimeout(t);
  }, [stage, segs, reduced, setPhase]);

  const skip = () => {
    if (done || reduced) {
      setPhase('desktop');
    } else {
      setLineIdx(POST_LINES.length);
      setStage('logo');
      setSegs(SEGMENTS);
      setDone(true);
      setTimeout(() => setPhase('desktop'), 100);
    }
  };

  return (
    <div className="boot" onClick={skip} onKeyDown={skip} role="button" tabIndex={0} ref={focusOnMount} aria-label="Skip boot sequence">
      {stage === 'post' ? (
        <div className="boot-line">
          {POST_LINES.slice(0, lineIdx).join('\n')}
          <span className="cursor-blink">▉</span>
        </div>
      ) : (
        <div className="boot-logo">
          <div className="bl-name">
            PRADEEPKUMAR <em>PORTFOLIO</em>
          </div>
          <div className="boot-bar" aria-hidden="true">
            {Array.from({ length: SEGMENTS }, (_, i) => (
              <i key={i} className={i < segs ? 'on' : ''} />
            ))}
          </div>
          <div style={{ fontSize: 'clamp(14px, 1.8vw, 20px)', color: '#9a9a9a' }}>
            Loading desktop, drivers and questionable life choices…
          </div>
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          right: 24,
          fontSize: 14,
          color: '#666',
        }}
      >
        Press any key / click to skip
      </div>
    </div>
  );
}

export function Shutdown() {
  const { setPhase } = useOS();
  return (
    <div className="shutdown">
      <div className="sd-msg">
        It's now safe to close this tab.
        <br />
        <span style={{ fontSize: '0.5em', color: '#9ab' }}>— Pradeepkumar Portfolio</span>
      </div>
      <button className="btn95" style={{ color: 'var(--dark)' }} onClick={() => setPhase('boot')} autoFocus>
        Power on again
      </button>
    </div>
  );
}
