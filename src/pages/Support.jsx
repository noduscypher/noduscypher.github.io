import { Link } from 'react-router-dom'
import PixelTitle from '../components/PixelTitle'
import data from '../data/support.json'
import { TYPE, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

const dim = { color: '#666', fontSize: TYPE.tag }
const hr = { borderTop: '1px solid #222', margin: '32px 0' }
const rule = { display: 'flex', alignItems: 'center', gap: 10, ...dim, fontWeight: 400, margin: '34px 0 6px' }

export default function Support() {
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <div style={{ textAlign: 'center' }}>
          <PixelTitle />
          <p style={{ ...mutedStyle, margin: '0 0 14px' }}>music i support</p>
          <p style={{ ...dim, margin: 0 }}>from my bandcamp collection · go buy from the artists<br />a list, not a playlist · 157 artists · 242 records</p>
        </div>
        <nav style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4, marginTop: 20 }}>
          {data.map(g => (
            <button key={g.letter} onClick={() => document.getElementById('l-' + g.letter)?.scrollIntoView()}
              style={{ ...linkStyle, background: 'none', border: 0, padding: '4px 7px', cursor: 'pointer', fontFamily: 'inherit' }}>{g.letter}</button>
          ))}
        </nav>
        <div style={hr} />
        {data.map(g => (
          <section key={g.letter} id={'l-' + g.letter}>
            <h2 style={rule}><span>{g.letter}</span><span style={{ flex: 1, borderTop: '1px solid #2a2a2a' }} /></h2>
            {g.artists.map(a => (
              <div key={a.artist} style={{ marginTop: 14 }}>
                <div style={{ color: '#ddd', fontSize: TYPE.base }}>{a.artist}</div>
                {a.records.map(r => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, display: 'block', width: 'fit-content', maxWidth: '100%' }}>{r.title}</a>
                ))}
              </div>
            ))}
          </section>
        ))}
        <div style={hr} />
        <div style={{ textAlign: 'center' }}>
          <Link to="/radio" style={linkStyle}>radio</Link>
          <span style={mutedStyle}> · </span>
          <Link to="/" style={linkStyle}>home</Link>
        </div>
      </div>
    </div>
  )
}
