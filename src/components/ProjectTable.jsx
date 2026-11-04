import { projects } from '../data'

export default function ProjectTable() {
  return (
    <div className="wrap">
      <table className="list">
        <thead>
          <tr><th>Project</th><th>Industry</th><th>Role</th><th>Outcome</th></tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id} onClick={() => (location.hash = p.id)}>
              <td><a href={`#${p.id}`}>{p.title}</a>{p.hook && <small>{p.hook}</small>}</td>
              <td data-label="Industry">{p.industry}</td><td data-label="Role">{p.role}</td><td data-label="Outcome">{p.outcome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
