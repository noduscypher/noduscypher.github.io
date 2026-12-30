import { Link } from 'react-router-dom'
import chillhop from '../data/chillhop'
import { MUTED, TYPE, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

const CALL_ID = '4cdcd2dc0447542cf5b450eda580ff66'
const WARM = '#d99a66'

const centre = { textAlign: 'center' }
const dim = { color: '#666', fontSize: TYPE.tag }
const hr = { borderTop: '1px solid #222', margin: '32px 0' }

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{children}</a>
)

export default function Radio() {
  return (
    <div style={pageWrap}>
      <div style={{ ...inner, ...centre }}>
        <h1 style={{ margin: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}radio-foto.webp`}
            alt="black and white photo of a couple choosing records beside a record player"
            width="1100"
            height="550"
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </h1>
        <p style={{ ...mutedStyle, letterSpacing: 6, margin: '4px 0 28px' }}>radio</p>

        <div style={mutedStyle}>tune in · call id</div>
        <div style={{ color: WARM, fontSize: TYPE.small, wordBreak: 'break-all', userSelect: 'all' }}>{CALL_ID}</div>
        <p style={{ ...mutedStyle, margin: '18px 0 6px' }}>not a web stream: you need Reticulum.<br />on air when the station is running<br />what's playing shows in the player</p>
        <div>
          <Ext href="https://github.com/fr33n0w/radio-lxst/releases/latest">get the player</Ext>
          <span style={{ color: MUTED }}> · </span>
          <Link to="/start-here" style={linkStyle}>what is reticulum?</Link>
        </div>

        <div style={hr} />

        <details style={{ marginBottom: 24 }}>
          <summary style={{ ...mutedStyle, cursor: 'pointer', marginBottom: 18 }}>credits &amp; licences</summary>
          <div style={{ ...dim, marginBottom: 14 }}>susurrosdamarzia · own works</div>
          <div style={dim}>Calibre · they want you · Shelflife 5 · Rudy · Let Me Hold You · Loves Too Tight To Mention ft. DRS · Ruti, Lungs (Calibre remixes) · with permission</div>
          <div style={{ marginBottom: 14 }}>
            <Ext href="https://calibre.bandcamp.com">bandcamp</Ext>
          </div>
          <div style={{ ...dim, marginTop: 14 }}>Chillhop Music · with permission</div>
          <div style={dim}>Diner · Essentials Summer 2026 · Solarpunk · Timezones Japan · Oregon Coast</div>
          <div>
            <Ext href="https://linktr.ee/chillhopmusic">chillhop music</Ext>
          </div>
          <details style={{ marginTop: 10, marginBottom: 14 }}>
            <summary style={{ ...dim, cursor: 'pointer' }}>tracklist</summary>
            {Object.entries(chillhop).map(([album, tracks]) => (
              <div key={album} style={{ marginTop: 12 }}>
                <div style={{ color: '#888', fontSize: TYPE.tag }}>{album}</div>
                {tracks.map(([artist, title]) => (
                  <div key={artist + title} style={dim}>{artist} · {title}</div>
                ))}
              </div>
            ))}
          </details>
          <div style={dim}>Azamat Agraba · OPUS 1 · CC BY-NC-ND 4.0</div>
          <div>
            <Ext href="https://azamatagraba.bandcamp.com/album/opus-1">album</Ext>
            <span style={{ color: MUTED }}> · </span>
            <Ext href="https://creativecommons.org/licenses/by-nc-nd/4.0/">licence</Ext>
          </div>
          <div style={{ ...dim, marginTop: 14 }}>Seren Deep · Sunday Walk · CC BY 4.0</div>
          <div>
            <Ext href="https://serendeept.bandcamp.com/track/sunday-walk">track</Ext>
            <span style={{ color: MUTED }}> · </span>
            <Ext href="https://creativecommons.org/licenses/by/4.0/">licence</Ext>
          </div>
          <div style={{ ...dim, marginTop: 14 }}>Kevin MacLeod · CC BY 4.0</div>
          <div style={dim}>Cool Vibes · Lobby Time · Night in Venice · Airport Lounge · Vibing Over Venus · Study And Relax · Backbay Lounge · Bossa Antigua · Smooth Lovin · George Street Shuffle</div>
          <div>
            <Ext href="https://incompetech.com/music/royalty-free/?genre=Jazz">tracks</Ext>
            <span style={{ color: MUTED }}> · </span>
            <Ext href="https://creativecommons.org/licenses/by/4.0/">licence</Ext>
          </div>
        </details>
        <div style={{ marginBottom: 18 }}>
          <Link to="/support" style={linkStyle}>music i support</Link>
        </div>
        <Link to="/" style={linkStyle}>back</Link>
      </div>
    </div>
  )
}
