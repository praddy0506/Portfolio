import { useState } from 'react';
import { PROJECTS } from '../os/data';

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(PROJECTS[0].id);

  return (
    <>
      <div className="app-content" style={{ paddingBottom: 4, flex: '0 0 auto' }}>
        <h2>Projects</h2>
        <p style={{ fontSize: 13, color: '#333', marginBottom: 6 }}>
          Selected work, 2023 — 2026. Click a row for the case file.
        </p>
      </div>
      <div style={{ overflowY: 'auto', flex: '1 1 auto', minHeight: 0 }}>
        {PROJECTS.map((p) => (
          <div key={p.id}>
            <button
              className={`proj-item${openId === p.id ? ' open' : ''}`}
              aria-expanded={openId === p.id}
              onClick={() => setOpenId(openId === p.id ? null : p.id)}
            >
              <span className="pi-name">{p.name}</span>
              <span className="pi-tag">{p.year}</span>
              <span className="pi-desc">{p.desc}</span>
            </button>
            {openId === p.id && (
              <div className="proj-detail">
                <p style={{ margin: '0 0 6px' }}>{p.detail}</p>
                <div className="tag-row" style={{ margin: '4px 0 6px' }}>
                  {p.stack.map((t) => (
                    <span key={t} className="tag95">
                      {t}
                    </span>
                  ))}
                </div>
                <span style={{ fontSize: 12, color: '#444' }}>Role: {p.role}</span>
                {p.link && (
                  <p style={{ margin: '8px 0 0' }}>
                    <a
                      className="link95"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${p.name} code on GitHub`}
                    >
                      View code on GitHub
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="statusbar">
        <div className="sb-cell">{PROJECTS.length} objects</div>
        <div className="sb-cell" style={{ flex: '0 0 150px' }}>
          {PROJECTS.reduce((a, p) => a + p.stack.length, 0)} technologies harmed
        </div>
      </div>
    </>
  );
}
