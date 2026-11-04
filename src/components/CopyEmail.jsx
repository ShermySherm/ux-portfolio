import { useState } from 'react'

// The address is stored in pieces and only joined when clicked, so it never
// appears in the page source or the rendered HTML for simple scrapers to find.
const PARTS = ['ssherman184', '@', 'gmail', '.', 'com']

export default function CopyEmail() {
  const [state, setState] = useState('idle') // idle | copied | failed

  async function copy() {
    const email = PARTS.join('')
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 2500)
  }

  return (
    <span>
      <button type="button" className="copy" onClick={copy}>
        {state === 'copied' ? 'Copied' : 'Copy email'}
      </button>
      <span role="status" className="sr">
        {state === 'copied' ? 'Email address copied to clipboard' : ''}
        {state === 'failed' ? 'Could not copy. Please use the contact form.' : ''}
      </span>
    </span>
  )
}
