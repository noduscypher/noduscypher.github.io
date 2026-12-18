import { Link } from 'react-router-dom'
import MeshText from '../components/originkit/ui/meshtexthover'
import { TEAL, MUTED, TYPE, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

// Folga de cada lado do título, para a malha se deformar sem cortar.
const TITLE_PAD = 26

const sections = [
  { title: 'read · listen', links: [
    { label: 'library', desc: 'where to find things', to: '/library' },
    { label: 'radio', desc: 'live music over reticulum', to: '/radio' },
  ] },
  { title: 'guides', links: [
    { label: 'columba', desc: 'manual for the android app', href: 'https://github.com/noduscypher/columba-manual' },
    { label: 'sideband', desc: 'setup guide', href: 'https://github.com/noduscypher/sideband-setup' },
    { label: 'meshchatx', desc: 'setup guide', href: 'https://github.com/noduscypher/meshchatx-setup' },
  ] },
  { title: 'people', links: [
    { label: 'network', desc: 'people and communities', to: '/network' },
  ] },
  { title: 'new here', links: [
    { label: 'reticulum', desc: 'start here', to: '/start-here' },
    { label: 'meshtastic', desc: 'start here', href: 'https://meshtastic.pt/getstarted' },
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
        {/* Duas linhas em vez de uma: "rawmesh" a 96px precisa de ~403px e
            era cortado no telemóvel. O componente só desenha uma linha, por
            isso empilham-se duas instâncias — cada uma mantém o hover. */}
        {/* O componente desenha centrado na sua caixa. Dando a cada linha uma
            caixa do tamanho do próprio texto (+ folga igual dos dois lados para
            as letras se deformarem sem cortar), as duas encostam à esquerda,
            como o resto da página. 57.7px é a largura de um caractere do
            monospace a 96px; a folga é cancelada pelo marginLeft. */}
        <div style={{ marginBottom: 4, marginLeft: -TITLE_PAD }}>
          {['raw', 'mesh'].map(line => (
            <div
              key={line}
              style={{ height: 104, width: Math.round(line.length * 57.7) + TITLE_PAD * 2 }}
            >
              <MeshText
                text={line}
                color={TEAL}
                font={{ fontFamily: 'monospace', variant: 'Bold', fontSize: 96 }}
                colorSplit={true}
                customColors={['#79ddbb', '#336699']}
                force={18}
              />
            </div>
          ))}
        </div>
        <p style={{ ...mutedStyle, fontSize: TYPE.sub, margin: '0 0 8px' }}>low-noise creator</p>
        <p style={{ color: '#777', fontSize: TYPE.tag, margin: '0 0 24px' }}>now · a test radio and the music i support · dec 2026</p>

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
        <p style={{ color: '#777', fontSize: TYPE.tag, margin: '0 0 16px', wordBreak: 'break-all' }}>
          on the mesh: <span style={{ color: TEAL, userSelect: 'all' }}>2f756995d6febcde6b850c1c005774c7:/page/index.mu</span>
        </p>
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
