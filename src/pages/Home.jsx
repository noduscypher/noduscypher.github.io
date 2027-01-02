import { Link } from 'react-router-dom'
import MeshTitle from '../components/MeshTitle'
import { TEAL, MUTED, TYPE, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

const sections = [
  { title: 'explore', links: [
    { label: 'library', desc: 'where to find things', to: '/library' },
    { label: 'radio', desc: 'live music over reticulum', to: '/radio' },
    { label: 'people', desc: 'links', to: '/network' },
  ] },
  { title: 'new here', links: [
    { label: 'reticulum', desc: 'start here', to: '/start-here' },
    { label: 'meshtastic', desc: 'start here', href: 'https://meshtastic.pt/getstarted' },
    { label: 'meshcore', desc: 'start here', href: 'https://meshcore.pt' },
  ] },
  { title: 'play', links: [
    { label: 'crapô', desc: 'against the computer', to: '/crapo' },
    { label: 'rock paper scissors', desc: 'quick game', to: '/rock-paper-scissors' },
    { label: 'minesweeper', desc: '9×9, 10 mines', to: '/minesweeper' },
    { label: 'pacman', desc: 'arrows or wasd', to: '/pacman' },
  ] },
]

const rule = { display: 'flex', alignItems: 'center', gap: 10, color: '#666', fontSize: TYPE.tag, margin: '30px 0 10px' }
const row = { display: 'flex', flexWrap: 'wrap', columnGap: 12, marginBottom: 8, alignItems: 'baseline', fontSize: TYPE.base }
const nameCol = { flex: '0 0 20ch' }
const descCol = { flex: '1 1 200px' }

function Row({ label, desc, to, href }) {
  return (
    <div style={row}>
      {to
        ? <Link to={to} style={{ ...linkStyle, ...nameCol }}>{label}</Link>
        : <a href={href} target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, ...nameCol }}>{label}</a>}
      <span style={{ ...mutedStyle, ...descCol }}>{desc}</span>
    </div>
  )
}

export default function Home() {
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <MeshTitle />
        <p style={{ ...mutedStyle, margin: '0 0 14px' }}>a quiet place to read, listen and connect</p>
        <img
          src={`${import.meta.env.BASE_URL}pintura.webp`}
          alt="abstract painting made from a photo of a couple by a record player"
          width="1100"
          height="550"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />

        {sections.map(s => (
          <section key={s.title}>
            <h2 style={{ ...rule, fontWeight: 400 }}>
              <span>{s.title}</span>
              <span style={{ flex: 1, borderTop: '1px solid #2a2a2a' }} />
            </h2>
            {s.links.map(l => <Row key={l.label} {...l} />)}
          </section>
        ))}

        <div style={{ borderTop: '1px solid #222', margin: '40px 0 24px' }} />
        <div style={{ marginBottom: 16, fontSize: TYPE.small }}>
          <Link to="/contacts" style={{ color: TEAL, textDecoration: 'none' }}>contacts</Link>
          <span style={{ color: MUTED }}> · </span>
          <Link to="/about" style={{ color: TEAL, textDecoration: 'none' }}>about</Link>
          <span style={{ color: MUTED }}> · </span>
          <Link to="/content-policy" style={{ color: TEAL, textDecoration: 'none' }}>content policy</Link>
        </div>
        <p style={{ color: MUTED, fontSize: TYPE.small, margin: 0 }}>walk quietly & keep the signal alive.</p>
      </div>
    </div>
  )
}
