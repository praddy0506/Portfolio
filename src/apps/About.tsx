
import { PROFILE } from '../os/data';

export default function About() {
  return (
    <>
      <div className="app-content">
        <div className="about-grid">
          <div className="avatar-frame raised">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Pradeep Kumar"
              style={{
                width: 112,
                height: 112,
                objectFit: 'cover',
              }}
            />
          </div>
          <div>
            <h2>{PROFILE.name}</h2>
            <p style={{ marginTop: -4 }}>
              <strong>{PROFILE.role}</strong> — {PROFILE.location}
            </p>
            <p style={{ fontSize: 14, color: '#333' }}>
              {PROFILE.tagline}
            </p>
          </div>
        </div>

        <hr className="app-hr" />
        {PROFILE.bio.map((p, i) => (
          <p key={i} style={{ fontSize: 14 }}>
            {p}
          </p>
        ))}

        <hr className="app-hr" />
        <h3>Quick facts</h3>
        <table className="fact-table">
          <tbody>
            {PROFILE.facts.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr className="app-hr" />
        <h3>Find me</h3>
        <p style={{ fontSize: 14 }}>
          {PROFILE.socials.map((s, i) => (
            <span key={s.label}>
              {i > 0 && ' · '}
              <a className="link95" href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>{' '}
              <span style={{ color: '#555', fontSize: 12 }}>
                ({s.handle})
              </span>
            </span>
          ))}
        </p>
      </div>

      <div className="statusbar">
        <div className="sb-cell">
          Status: available for interesting problems
        </div>
        <div className="sb-cell" style={{ flex: '0 0 120px' }}>
          v6.0.0
        </div>
      </div>
    </>
  );
}
