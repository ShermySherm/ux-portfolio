import { useState, useEffect } from 'react'
import { sections as defaultSections } from '../data'

const asset = (path) =>
  path.startsWith('data:') ? path : import.meta.env.BASE_URL + path.replace(/^\//, '')

const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function Table({ head, rows }) {
  return (
    <div className="wrap">
      <table>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

// Full-screen viewer. Click the picture to switch between fit and full size. Esc or a click outside closes it.
function Lightbox({ images, start = 0, onClose }) {
  const [i, setI] = useState(start)
  const [zoom, setZoom] = useState(false)
  const n = images.length
  const go = (k) => { setZoom(false); setI((k + n) % n) }
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (n > 1 && e.key === 'ArrowLeft') go(i - 1)
      if (n > 1 && e.key === 'ArrowRight') go(i + 1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  })
  const cur = images[i]
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button type="button" className="lb-x" onClick={onClose} aria-label="Close">×</button>
      {n > 1 && <button type="button" className="lb-btn prev" onClick={(e) => { e.stopPropagation(); go(i - 1) }} aria-label="Previous image">‹</button>}
      {n > 1 && <button type="button" className="lb-btn next" onClick={(e) => { e.stopPropagation(); go(i + 1) }} aria-label="Next image">›</button>}
      <div className={'lb-stage' + (zoom ? ' zoom' : '')}>
        <img src={asset(cur.src)} alt={cur.alt || ''} onClick={(e) => { e.stopPropagation(); setZoom((z) => !z) }} />
      </div>
      <div className="lb-cap" onClick={(e) => e.stopPropagation()}>
        {cur.caption && <span>{cur.caption}</span>}
        <small>{n > 1 ? `${i + 1} of ${n} · ` : ''}{zoom ? 'Click the image to fit the screen' : 'Click the image for full size'}</small>
      </div>
    </div>
  )
}

// An image is either a string (dashed placeholder box) or { src, alt } (file in public/images)
function Figure({ image }) {
  const [open, setOpen] = useState(false)
  if (!image) return null
  if (typeof image === 'string') return <div className="img">{image}</div>
  const img = (
    <button type="button" className="zoomable" onClick={() => setOpen(true)} aria-label="View larger">
      <img className="shot" src={asset(image.src)} alt={image.alt || ''} loading="lazy" />
    </button>
  )
  return (
    <>
      {image.caption ? <figure className="fig">{img}<figcaption>{image.caption}</figcaption></figure> : img}
      {open && <Lightbox images={[image]} onClose={() => setOpen(false)} />}
    </>
  )
}

// Several screenshots in one place. One shows at a time, with arrows, dots, and the arrow keys.
function Carousel({ images }) {
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const n = images.length
  const go = (k) => setI((k + n) % n)
  useEffect(() => {
    // load the neighbors ahead of time so moving between slides feels instant
    ;[i - 1, i + 1].forEach((k) => { const im = images[(k + n) % n]; if (im) new Image().src = asset(im.src) })
  }, [i, images, n])
  const cur = images[i]
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
  }
  return (
    <figure className="car" role="group" aria-roledescription="carousel" aria-label="Screenshots" tabIndex={0} onKeyDown={onKey}>
      <div className="car-stage">
        <button type="button" className="car-btn prev" onClick={() => go(i - 1)} aria-label="Previous image">‹</button>
        <button type="button" className="car-open" onClick={() => setOpen(true)} aria-label="View larger" title="View larger">
          <img src={asset(cur.src)} alt={cur.alt || ''} />
        </button>
        <button type="button" className="car-btn next" onClick={() => go(i + 1)} aria-label="Next image">›</button>
      </div>
      <figcaption aria-live="polite">{cur.caption}</figcaption>
      <div className="car-bar">
        <span className="car-count">{i + 1} of {n}</span>
        <span className="car-dots">
          {images.map((_, k) => (
            <button type="button" key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Image ${k + 1}`} aria-current={k === i} />
          ))}
        </span>
      </div>
      {open && <Lightbox images={images} start={i} onClose={() => { setOpen(false) }} />}
    </figure>
  )
}

// Renders whatever a section or sub-section contains, in a fixed order.
function Blocks({ b }) {
  return (
    <>
      {b.text && <p>{b.text}</p>}
      {b.paras?.map((t, i) => <p key={i}>{t}</p>)}
      {b.bullets && <ul>{b.bullets.map((x) => <li key={x}>{x}</li>)}</ul>}
      {b.table && <Table {...b.table} />}
      {b.image && <Figure image={b.image} />}
      {b.images && (b.images.length > 1 && b.images.every((im) => typeof im === 'object')
        ? <Carousel images={b.images} />
        : b.images.map((im, i) => <Figure key={i} image={im} />))}
      {b.after?.map((t, i) => <p key={'a' + i}>{t}</p>)}
    </>
  )
}

export default function CaseStudy({ p, prev, next }) {
  const sections = p.sections || defaultSections
  const props = [['Role', p.role], ['Team', p.team], ['Timeline', p.time], ['Tools', p.tools], p.methods && ['Methods', p.methods], ['Status', p.status]].filter(Boolean)
  return (
    <>
      <a className="back" href="#home">← All work</a>
      <h1>{p.title}</h1>
      <div className="wrap">
        <table className="props">
          <tbody>{props.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody>
        </table>
      </div>
      {p.credits !== null && (
        <details><summary>Credits and sign-offs</summary><p>{p.credits || 'List collaborators and reviewers.'}</p></details>
      )}

      <h2 style={{ marginTop: 36 }}>Contents</h2>
      <ul className="toc">
        {sections.flatMap((s) => [
          <li key={s.id}><a href="#" onClick={jump(s.id)}>{s.title}</a></li>,
          ...(s.subs || []).map((c) => <li key={c.id} className="sub"><a href="#" onClick={jump(c.id)}>{c.title}</a></li>),
        ])}
      </ul>

      {sections.map((s) => (
        <section key={s.id}>
          <h2 id={s.id}>{s.title}</h2>
          <Blocks b={s} />
          {s.subs?.map((c) => (
            <div key={c.id}>
              <h3 id={c.id}>{c.title}</h3>
              <Blocks b={c} />
            </div>
          ))}
        </section>
      ))}

      <div className="pn">
        <span>{prev && <a href={`#${prev.id}`}>← {prev.title}</a>}</span>
        <a href="#home">All work</a>
        <span>{next && <a href={`#${next.id}`}>{next.title} →</a>}</span>
      </div>
    </>
  )
}
