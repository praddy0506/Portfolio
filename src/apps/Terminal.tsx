import { useEffect, useRef, useState } from 'react';
import { APPS, EXPERIENCE, PROFILE, PROJECTS, SKILLS, type AppId } from '../os/data';
import { useOS } from '../os/store';

type Line = { type: 'cmd' | 'out' | 'ok' | 'err' | 'dir' | 'accent'; text: string };

const BANNER: Line[] = [
  { type: 'accent', text: 'PRADEEP DOS [Version 6.0.2026]' },
  { type: 'out', text: '(c) Pradeep Kumar. Some rights reserved.' },
  { type: 'out', text: "Type 'help' to see what this machine can do." },
  { type: 'out', text: '' },
];

function helpLines(): Line[] {
  return [
    { type: 'accent', text: 'Available commands:' },
    { type: 'out', text: '  help              this list' },
    { type: 'out', text: '  about             who is Pradeep' },
    { type: 'out', text: '  projects          selected work' },
    { type: 'out', text: '  skills            the stack' },
    { type: 'out', text: '  experience        job history' },
    { type: 'out', text: '  contact           how to reach him' },
    { type: 'out', text: '  socials           links, handles' },
    { type: 'out', text: '  dir  / ls         desktop contents' },
    { type: 'out', text: '  open <program>    launch a window' },
    { type: 'out', text: '  echo <text>       say something' },
    { type: 'out', text: '  date, ver, whoami you know these' },
    { type: 'out', text: '  balloons          do it' },
    { type: 'out', text: '  cls               clear screen' },
    { type: 'out', text: '  exit              close terminal' },
  ];
}

export default function Terminal() {
  const { closeApp, openApp, launchBalloons } = useOS();
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmdLine: Line = { type: 'cmd', text: `C:\\PRADEEP> ${raw}` };
    const input = raw.trim();
    if (!input) {
      setLines((p) => [...p, cmdLine]);
      return;
    }
    setHistory((h) => [...h, input]);
    setHIdx(-1);

    const [cmd, ...args] = input.toLowerCase().split(/\s+/);
    const rest = raw.trim().split(/\s+/).slice(1).join(' ');
    let out: Line[] = [];

    switch (cmd) {
      case 'help':
        out = helpLines();
        break;
      case 'about':
        out = [
          { type: 'accent', text: PROFILE.name },
          { type: 'out', text: `${PROFILE.role} — ${PROFILE.location}` },
          { type: 'out', text: PROFILE.tagline },
          { type: 'out', text: '' },
          { type: 'out', text: "Tip: 'open about' for the full dossier." },
        ];
        break;
      case 'whoami':
        out = [{ type: 'out', text: 'guest — but Pradeep would like to hear from you. Try: contact' }];
        break;
      case 'projects':
        out = PROJECTS.map((p) => ({ type: 'out', text: `  ${p.name.padEnd(12)} ${p.year}  ${p.desc}` }));
        break;
      case 'skills': {
        const flat = SKILLS.flatMap((g) => g.skills.map(([n, l]) => ({ n, l })));
        out = flat.map((s) => {
          const bars = '█'.repeat(Math.round(s.l / 10)).padEnd(10, '░');
          return { type: 'out', text: `  ${bars} ${s.n}` };
        });
        break;
      }
      case 'experience':
        out = EXPERIENCE.map((x) => ({ type: 'out', text: `  ${x.when.padEnd(11)} ${x.role} — ${x.org}` }));
        break;
      case 'contact':
        out = [
          { type: 'out', text: `  email    ${PROFILE.email}` },
          ...PROFILE.socials.map((s) => ({ type: 'out' as const, text: `  ${s.label.padEnd(9)}${s.handle}` })),
          { type: 'out', text: '' },
          { type: 'ok', text: "Tip: 'open contact' opens the message window." },
        ];
        break;
      case 'socials':
        out = PROFILE.socials.map((s) => ({ type: 'out', text: `  ${s.label}: ${s.url} (${s.handle})` }));
        break;
      case 'dir':
      case 'ls': {
        const names = (Object.keys(APPS) as AppId[]).map((id) => `${APPS[id].title.split(' — ')[0]}.exe`);
        out = [
          { type: 'dir', text: ' Directory of C:\\PRADEEP\\DESKTOP' },
          ...names.map((n) => ({ type: 'out' as const, text: `  ${new Date().getFullYear()}-01-01  09:00    ${n}` })),
          { type: 'out', text: `  ${names.length} file(s) — all of them worth clicking` },
        ];
        break;
      }
      case 'open': {
        const target = (args[0] || '') as AppId;
        if (Object.hasOwn(APPS, target)) {
          openApp(target);
          out = [{ type: 'ok', text: `Starting ${APPS[target].title} ...` }];
        } else if (!args[0]) {
          out = [{ type: 'err', text: 'OPEN: missing operand. Try: open projects' }];
        } else {
          out = [{ type: 'err', text: `OPEN: unknown program '${args[0]}'. Try: dir` }];
        }
        break;
      }
      case 'echo':
        out = [{ type: 'out', text: rest || '' }];
        break;
      case 'date':
      case 'time':
        out = [{ type: 'out', text: new Date().toString() }];
        break;
      case 'ver':
        out = [{ type: 'out', text: 'PRADEEP DOS 6.0.2026 — built with React, caffeine and nostalgia' }];
        break;
      case 'cls':
      case 'clear':
        setLines([]);
        return;
      case 'exit':
        closeApp('terminal');
        return;
      case 'sudo':
        out = [
          { type: 'err', text: 'guest is not in the sudoers file. This incident will be reported to Pradeep.' },
        ];
        break;
      case 'rm':
        out = [{ type: 'err', text: "rm: operation refused. Pradeep likes his files where they are." }];
        break;
      case 'balloons':
      case 'balloon':
        launchBalloons();
        out = [{ type: 'ok', text: 'Releasing balloons. Pop them before they escape.' }];
        break;
      case 'coffee':
        out = [{ type: 'out', text: 'Brewing filter coffee... done. This is a simulation; no coffee was produced.' }];
        break;
      case 'hire':
        out = [
          { type: 'ok', text: 'Excellent decision. Opening contact window...' },
        ];
        openApp('contact');
        break;
      default:
        out = [
          { type: 'err', text: `Bad command or file name: '${cmd}'` },
          { type: 'out', text: "Type 'help' for a list of commands." },
        ];
    }
    setLines((prev) => [...prev, cmdLine, ...out]);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(value);
      setValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const idx = hIdx === -1 ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(idx);
      setValue(history[idx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (hIdx === -1) return;
      const idx = hIdx + 1;
      if (idx >= history.length) {
        setHIdx(-1);
        setValue('');
      } else {
        setHIdx(idx);
        setValue(history[idx]);
      }
    }
  };

  return (
    <div
      className="term"
      ref={boxRef}
      onClick={() => inputRef.current?.focus()}
      role="textbox"
      aria-label="Terminal — type help for commands"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key.length === 1 && document.activeElement !== inputRef.current) {
          inputRef.current?.focus();
        }
      }}
    >
      {lines.map((l, i) => (
        <div key={i} className={`t-line t-${l.type}`}>
          {l.text || ' '}
        </div>
      ))}
      <div className="term-input-row">
        <span style={{ whiteSpace: 'pre' }}>C:\PRADEEP&gt;&nbsp;</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          aria-label="Terminal input"
          autoFocus
          spellCheck={false}
        />
      </div>
    </div>
  );
}
