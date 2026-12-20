import { Link } from 'react-router-dom'
import { MUTED, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

export default function NotFound() {
  return (
    <div style={pageWrap}>
      <div style={{ ...inner, textAlign: 'center' }}>
        <h1 style={{ color: MUTED, fontSize: 16, fontWeight: 'normal', letterSpacing: 6, margin: '0 0 12px' }}>not found</h1>
        <p style={{ ...mutedStyle, margin: '0 0 28px' }}>there is nothing at this address</p>
        <Link to="/" style={linkStyle}>home</Link>
      </div>
    </div>
  )
}
