import { Link } from 'react-router-dom'
import { TEAL, MUTED, pageWrap, inner } from '../styles'
import Topo from '../components/Topo'

const web = [
  { label: 'rnspt', desc: '[pt] comunidade Reticulum em Portugal', to: '/rnspt' },
  { label: 'MeshtasticPT', desc: 'comunidade Meshtastic em Portugal', href: 'https://meshtastic.pt' },
  { label: 'MeshCore Portugal', desc: 'comunidade MeshCore em Portugal', href: 'https://meshcore.pt' },
  { label: 'leandro fuego', desc: 'fire kitchen · regenerative food', href: 'https://rawmesh.neocities.org/leandro-fuego.html' },
  { label: 'zitron.pt', desc: 'graphic & web design · bitcoin · nostr', href: 'https://zitron.pt' },
  { label: 'aceitabitcoin.pt', desc: 'negócios que aceitam Bitcoin em Portugal', href: 'https://aceitabitcoin.pt' },
  { label: 'joão bordalo · nostr', desc: 'notes from the network', href: 'https://joaobordalo.com/nostr/?62cef883863022a4f1d60d54857c9d729650702c9fe227b0988c0b6e36c4bcce' },
]

export default function Network() {
  return (
    <div style={pageWrap}>
      <div style={inner}>

        <Topo imagem="people.webp" alt="abstract painting of points of light linked into a network" nome="people" legenda="links and communities" />

        <div style={{ marginBottom: 36 }}>
          <p style={{ color: TEAL, fontSize: 15, margin: '0 0 12px', letterSpacing: 1 }}>
            web
          </p>
          {web.map(({ label, desc, href, to }) => (
            <div key={label} style={{ marginBottom: 8 }}>
              {to
                ? <Link to={to} style={{ color: '#cccccc', textDecoration: 'none', fontSize: 17 }}>{label}</Link>
                : <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: '#cccccc', textDecoration: 'none', fontSize: 17 }}>{label}</a>
              }
              <span style={{ color: MUTED, fontSize: 17 }}> · {desc}</span>
            </div>
          ))}
        </div>

        <div>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none', fontSize: 16 }}>← back</Link>
        </div>

      </div>
    </div>
  )
}
