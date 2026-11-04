import { about } from '../data'
import CopyEmail from './CopyEmail'

export default function About() {
  return (
    <>
      <div className="wrap">
        <table className="props">
          <tbody>
            {about.details.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
            <tr><th>Email</th><td><CopyEmail /></td></tr>
            <tr>
              <th>Links</th>
              <td>
                {about.links.map((l, i) => (
                  <span key={l.label}>
                    {i > 0 && ', '}
                    <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  </span>
                ))}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What I do</h2>
      {about.groups.map((g) => (
        <details key={g.title} open={g.open}>
          <summary>{g.title}</summary>
          <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </details>
      ))}

      <h2>Skills and tools</h2>
      <div className="wrap">
        <table>
          <thead><tr><th>Area</th><th>What I do</th></tr></thead>
          <tbody>{about.skills.map(([a, w]) => <tr key={a}><td>{a}</td><td>{w}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>Experience</h2>
      <ul>
        {about.experience.map((e) => (
          <li key={e.company}><b>{e.company}</b>, {e.role} ({e.years}). {e.impact}</li>
        ))}
      </ul>

      <h2>Education and certifications</h2>
      <ul>{about.education.map((e) => <li key={e}>{e}</li>)}</ul>

      {about.outside && <details><summary>Outside of work</summary><p>{about.outside}</p></details>}
    </>
  )
}
