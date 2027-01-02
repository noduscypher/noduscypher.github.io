import { Link } from 'react-router-dom'
import { TEAL, MUTED, pageWrap, inner } from '../styles'
import Zap from '../components/Zap'

const sections = [
  {
    title: 'books · philosophy',
    links: [
      { label: 'gutenberg.org', desc: '70,000 free ebooks', href: 'https://gutenberg.org' },
      { label: 'standardebooks.org', desc: 'beautifully formatted public domain books', href: 'https://standardebooks.org' },
      { label: 'archive.org', desc: 'internet archive, books, music, software', href: 'https://archive.org' },
    ],
  },
  {
    title: 'mesh · reticulum · radio',
    links: [
      { label: 'reticulum.network', desc: 'official docs and protocol', href: 'https://reticulum.network' },
      { label: 'unsigned.io/rnode', desc: 'RNode LoRa hardware', href: 'https://unsigned.io/rnode' },
      { label: 'github · Reticulum', desc: 'source code', href: 'https://github.com/markqvist/Reticulum' },
      { label: 'meshtastic.org', desc: 'LoRa mesh for the masses', href: 'https://meshtastic.org' },
      { label: 'btc-offgrid', desc: 'bitcoin over meshtastic radio · beta, test coins only', href: 'https://diybitcoin.github.io/guides/?page=off-grid' },
      { label: 'meshtastic.pt', desc: 'comunidade portuguesa · LoRa off-grid', href: 'https://meshtastic.pt' },
      { label: 'meshcore.pt', desc: 'comunidade portuguesa · LoRa off-grid', href: 'https://meshcore.pt' },
    ],
  },
]

// os meus guias: o texto vive no GitHub, aqui so se liga
const guides = [
  { label: 'columba', desc: 'android messenger · PT/EN', href: 'https://github.com/noduscypher/columba-manual' },
  { label: 'sideband', desc: 'linux, raspberry pi, desktop · PT/EN', href: 'https://github.com/noduscypher/sideband-setup' },
  { label: 'meshchatx', desc: 'desktop client', href: 'https://github.com/noduscypher/meshchatx-setup' },
  { label: 'nomadnet', desc: 'your own node · PT/EN', href: 'https://github.com/noduscypher/nomadnet-setup' },
  { label: 't-deck', desc: 't-deck plus + meshtastic · PT/EN/ES/JA', href: 'https://github.com/noduscypher/tdeck-guides' },
  { label: 'mesh guides', desc: 'meshtastic EU868, off-grid nodes · PT/EN/ES', href: 'https://github.com/noduscypher/mesh-guides' },
  { label: 'susurro cabula', desc: 'cheat-sheet for a roland aira compact rig', href: 'https://github.com/noduscypher/susurro-cabula' },
]

export default function Library() {
  return (
    <div style={pageWrap}>
      <div style={inner}>

        <div style={{ textAlign: 'center', margin: '0 0 48px' }}>
          <h1 style={{ margin: 0 }}>
            <img
              src={`${import.meta.env.BASE_URL}library.webp`}
              alt="abstract painting of shelves full of books"
              width="1100"
              height="550"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </h1>
          <p style={{ color: MUTED, fontSize: 16, letterSpacing: 6, margin: '4px 0 6px' }}>library</p>
          <p style={{ color: MUTED, fontSize: 16, margin: 0 }}>
            curated resources · no accounts · no trackers of my own
          </p>
        </div>

        <div style={{ marginBottom: 36 }}>
          <p style={{ color: TEAL, fontSize: 15, margin: '0 0 12px', letterSpacing: 1 }}>
            my guides
          </p>
          {guides.map(({ label, desc, href }) => (
            <div key={label} style={{ marginBottom: 8 }}>
              <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: '#cccccc', textDecoration: 'none', fontSize: 17 }}>
                {label}
              </a>
              <span style={{ color: MUTED, fontSize: 17 }}> · {desc}</span>
            </div>
          ))}
          <Zap />
        </div>

        <div style={{ marginBottom: 36 }}>
          <p style={{ color: TEAL, fontSize: 15, margin: '0 0 12px', letterSpacing: 1 }}>
            mirror you can run yourself
          </p>
          <div style={{ marginBottom: 8 }}>
            <a
              href="https://library.kiwix.org"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#cccccc', textDecoration: 'none', fontSize: 17 }}
            >
              library.kiwix.org
            </a>
            <span style={{ color: MUTED, fontSize: 17 }}> · wikipedia, MDN, gutenberg and more</span>
          </div>
        </div>

        {sections.map(({ title, links }) => (
          <div key={title} style={{ marginBottom: 36 }}>
            <p style={{ color: TEAL, fontSize: 15, margin: '0 0 12px', letterSpacing: 1 }}>
              {title}
            </p>
            {links.map(({ label, desc, href }) => (
              <div key={label} style={{ marginBottom: 8 }}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#cccccc', textDecoration: 'none', fontSize: 17 }}
                >
                  {label}
                </a>
                <span style={{ color: MUTED, fontSize: 17 }}> · {desc}</span>
              </div>
            ))}
          </div>
        ))}

        <div style={{ marginBottom: 36, paddingTop: 8, borderTop: '1px solid #222' }}>
          <p style={{ color: TEAL, fontSize: 15, margin: '20px 0 12px', letterSpacing: 1 }}>
            on the node
          </p>
          <p style={{ color: '#aaaaaa', fontSize: 17, lineHeight: 1.7, margin: '0 0 12px' }}>
            rawmesh runs its own offline library on a raspberry pi — wikipedia,
            medicine and sciences, books, technical docs. It is stored on the node,
            off the cloud, and served over reticulum.
          </p>
          <div style={{ marginBottom: 8, fontSize: 17, color: '#cccccc', wordBreak: 'break-all' }}>
            2f756995d6febcde6b850c1c005774c7:/page/library.mu
          </div>
          <p style={{ color: MUTED, fontSize: 16, margin: 0 }}>
            That address opens in a reticulum client, not a web browser.{' '}
            <Link to="/start-here" style={{ color: TEAL, textDecoration: 'none' }}>start here</Link>
            {' '}if you do not have one yet.
          </p>
        </div>

        <div>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none', fontSize: 16 }}>← back</Link>
        </div>

      </div>
    </div>
  )
}
