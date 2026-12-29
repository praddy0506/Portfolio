import { SKILLS } from '../os/data';

export default function Skills() {
  return (
    <>
      <div className="app-content">
        <h2>Skills</h2>
        <p style={{ fontSize: 13, color: '#333' }}>
          Self-reported proficiency, calibrated against code review comments received.
        </p>
        {SKILLS.map((g) => (
          <section key={g.title} style={{ marginTop: 14 }}>
            <h3 style={{ marginTop: 0 }}>{g.title}</h3>
            {g.skills.map(([name, level]) => (
              <div className="skill-row" key={name}>
                <span>{name}</span>
                <span className="pbar" role="img" aria-label={`${name}: ${level} percent`}>
                  {Array.from({ length: 10 }, (_, i) => (
                    <i key={i} style={{ visibility: i < Math.round(level / 10) ? 'visible' : 'hidden' }} />
                  ))}
                </span>
                <span style={{ textAlign: 'right', fontSize: 12 }}>{level}%</span>
              </div>
            ))}
          </section>
        ))}
      </div>
      <div className="statusbar">
        <div className="sb-cell">No skills were harmed in the making of this window</div>
      </div>
    </>
  );
}
