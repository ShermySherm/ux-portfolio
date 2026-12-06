import { projects } from '../data'

export default function ProjectTable() {
  return (
    <div className="wrap">
      <table className="list">
        <thead>
          <tr><th>Project</th><th>Designed for</th><th>Role</th><th>Timeline</th><th>Outcome</th></tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id} onClick={() => (location.hash = p.id)}>
              <td><a className="hl" href={`#${p.id}`}>{p.title}</a>{p.hook && <small><span className="hl">{p.hook}</span></small>}</td>
              <td data-label="Designed for"><span className="hl">{p.users}</span></td><td data-label="Role"><span className="hl">{p.role}</span></td><td data-label="Timeline"><span className="hl">{p.time}</span></td><td data-label="Outcome"><span className="hl">{p.outcome}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
