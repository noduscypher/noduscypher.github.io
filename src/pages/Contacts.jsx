import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TEAL, MUTED, TYPE, pageWrap, inner } from '../styles'

const contact = [
  { label: 'node', value: '2f756995d6febcde6b850c1c005774c7:/page/index.mu', href: null, desc: 'this node, on the mesh' },
  { label: 'lxmf', value: 'e0b83793dc64a49b26649ee663fd4f15', href: null, desc: 'contact on the reticulum network' },
  { label: 'email', value: 'rawmesh.corned600@passinbox.com', href: 'mailto:rawmesh.corned600@passinbox.com', desc: 'for those not on the mesh' },
  { label: 'nostr', value: 'noduscypher@nostrcheck.me', href: 'https://primal.net/p/nprofile1qqs8p3mx6glh492228t0095j7nmmhnvrwds5vdtz5d7g8ekvdst6kzcjyesxg', desc: 'notes and articles' },
  { label: 'code', value:'github.com/noduscypher', href: 'https://github.com/noduscypher', desc: 'guides and manuals, in several languages' },
  { label: 'music', value: 'bandcamp.com/noduscypher', href: 'https://bandcamp.com/noduscypher', desc: 'records i support, by other artists' },
  { label: 'lightning', value: 'trustyflame02@zeuspay.com', href: null, desc: 'donations' },
]

const COPY = ['node', 'lxmf', 'email', 'nostr', 'lightning']

// pontos onde um endereço comprido pode partir sem ficar uma letra sozinha
function breakable(text) {
  return text.split(/(?=[:@/])/).map((part, i) => <span key={i}>{i > 0 && <wbr />}{part}</span>)
}

function CopyButton({ value }) {
  const [state, setState] = useState('copy')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch {
      setState('select it and copy')
    }
    setTimeout(() => setState('copy'), 2000)
  }
  return (
    <button type="button" onClick={copy} style={{ alignSelf: 'flex-start', background: 'none', border: '1px solid #2a2a2a', borderRadius: 4, color: TEAL, font: 'inherit', fontSize: 13, padding: '2px 10px', marginTop: 6, cursor: 'pointer' }}>
      {state}
    </button>
  )
}

export default function Contacts() {
  return (
    <div style={pageWrap}>
      <div style={inner}>

        <p style={{ color: MUTED, fontSize: TYPE.small, marginBottom: 32 }}>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none' }}>rawmesh</Link>
          <span style={{ color: MUTED }}> · contacts</span>
        </p>

        <h1 style={{ color: '#cccccc', fontSize: TYPE.title, fontWeight: 'normal', margin: '0 0 4px', letterSpacing: 1 }}>
          contacts
        </h1>
        <p style={{ color: MUTED, fontSize: TYPE.small, margin: '0 0 32px' }}>low-noise creator</p>

        <div style={{ marginBottom: 32 }}>
          {contact.map(({ label, value, href, desc }) => (
            <div key={label} style={{ marginBottom: 16, fontSize: TYPE.small, display: 'flex', flexWrap: 'wrap', columnGap: 12 }}>
              <span style={{ color: MUTED, width: 88, flexShrink: 0 }}>{label}</span>
              <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 310px', minWidth: 0 }}>
                {href
                  ? <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" style={{ color: TEAL, textDecoration: 'none', overflowWrap: 'anywhere' }}>{breakable(value)}</a>
                  : <span style={{ color: TEAL, overflowWrap: 'anywhere' }}>{breakable(value)}</span>
                }
                <span style={{ color: MUTED, fontSize: 14, lineHeight: 1.5, marginTop: 1 }}>{desc}</span>
                {COPY.includes(label) && <CopyButton value={value} />}
              </div>
            </div>
          ))}
        </div>

        <div>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none', fontSize: TYPE.small }}>← back</Link>
        </div>

      </div>
    </div>
  )
}
