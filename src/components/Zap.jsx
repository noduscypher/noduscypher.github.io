import { useState } from 'react'
import { TEAL, MUTED } from '../styles'

const ADDRESS = 'trustyflame02@zeuspay.com'
const link = { color: TEAL, background: 'none', border: 0, padding: 0, font: 'inherit', cursor: 'pointer', textDecoration: 'none' }

// pedido discreto de sats, por baixo dos guias (nunca nas páginas de rádio/música)
export default function Zap() {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(ADDRESS).then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  })

  return (
    <div style={{ marginTop: 18, fontSize: 15, color: MUTED }}>
      <div>did a guide help? send a few sats ⚡</div>
      <div style={{ color: '#cccccc', wordBreak: 'break-all', userSelect: 'all', margin: '4px 0' }}>{ADDRESS}</div>
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        <button type="button" onClick={copy} style={link}>{copied ? 'copied' : 'copy'}</button>
        <a href={`lightning:${ADDRESS}`} style={link}>open wallet</a>
      </div>
      <details style={{ marginTop: 4 }}>
        <summary style={{ ...link, listStyle: 'none' }}>show qr</summary>
        <img src={`${import.meta.env.BASE_URL}zap-qr.png`} alt={`QR code for the Lightning address ${ADDRESS}`}
          width="180" height="180" style={{ display: 'block', marginTop: 10, imageRendering: 'pixelated' }} />
      </details>
    </div>
  )
}
