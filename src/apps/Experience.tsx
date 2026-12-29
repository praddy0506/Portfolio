import { EDUCATION, EXPERIENCE } from '../os/data';

export default function Experience() {
  return (
    <>
      <div className="app-content">
        <h2>Experience</h2>
        <div>
          {EXPERIENCE.map((x) => (
            <div className="xp-item" key={x.role + x.when}>
              <div className="xp-when">{x.when}</div>
              <div>
                <div className="xp-role">{x.role}</div>
                <div className="xp-org">{x.org}</div>
                <ul>
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <hr className="app-hr" />
        <div className="xp-item">
          <div className="xp-when">{EDUCATION.when}</div>
          <div>
            <div className="xp-role">{EDUCATION.title}</div>
            <div className="xp-org">{EDUCATION.org}</div>
          </div>
        </div>
      </div>
      <div className="statusbar">
        <div className="sb-cell">{EXPERIENCE.length} </div>
        <div className="sb-cell" style={{ flex: '0 0 110px' }}>
        </div>
      </div>
    </>
  );
}
