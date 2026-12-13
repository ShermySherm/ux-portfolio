import { useState } from 'react'
import { codeProjects } from '../data'
import calcHtml from '../demos/calculator/index.html?raw'
import calcCss from '../demos/calculator/calculator.css?raw'
import calcJs from '../demos/calculator/calculator.js?raw'
import setHtml from '../demos/setbst/demo.html?raw'
import setWasm from '../demos/setbst/setbst.b64.txt?raw'
import tttCss from '../demos/tictactoe/app.css?raw'
import tttJs from '../demos/tictactoe/app.js?raw'

// Demos run inside a sandboxed frame so they stay separate from the portfolio.
const calcDoc = calcHtml
  .replace('<link rel="stylesheet" href="css/calculator.css">', () => `<style>${calcCss}</style>`)
  .replace('</head>', () => '<style>.calculator{width:min(400px,92vw)}</style></head>')
  .replace('<script src="calculator.js"></script>', () => `<script>${calcJs}</script>`)
const tttDoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:24px;font-family:sans-serif}${tttCss}</style></head><body><div id="root"></div><script type="module">${tttJs}</script></body></html>`
const setDoc = setHtml.replace('__WASM__', () => setWasm.trim())
const docs = { calculator: calcDoc, tictactoe: tttDoc, bst: setDoc }

export default function CodeWork() {
  const [open, setOpen] = useState(null)
  return (
    <div className="wrap">
      <table className="list code">
        <thead>
          <tr><th>Project</th><th>Built with</th><th>Year</th><th>Links</th></tr>
        </thead>
        <tbody>
          {codeProjects.map((p) => [
            <tr key={p.id}>
              <td><span className="hl t">{p.title}</span><small><span className="hl">{p.hook}</span></small></td>
              <td data-label="Built with"><span className="hl">{p.stack}</span></td>
              <td data-label="Year"><span className="hl">{p.year}</span></td>
              <td data-label="Links">
                <span className="btns">
                  {docs[p.id] && (
                    <button type="button" className="btn" aria-expanded={open === p.id} onClick={() => setOpen(open === p.id ? null : p.id)}>
                      Try it
                    </button>
                  )}
                  <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer">View code</a>
                </span>
              </td>
            </tr>,
            open === p.id && (
              <tr key={p.id + '-demo'} className="demo-row">
                <td colSpan={4}>
                  <button type="button" className="demo-x" aria-label="Close demo" onClick={() => setOpen(null)}>×</button>
                  <iframe className={'demo-' + p.id} title={`${p.title} demo`} srcDoc={docs[p.id]} sandbox="allow-scripts" loading="lazy" />
                </td>
              </tr>
            ),
          ])}
        </tbody>
      </table>
    </div>
  )
}
