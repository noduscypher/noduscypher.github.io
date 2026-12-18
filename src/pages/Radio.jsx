import { Link } from 'react-router-dom'
import PixelTitle from '../components/PixelTitle'
import { MUTED, TYPE, pageWrap, inner, linkStyle, mutedStyle } from '../styles'

const CALL_ID = '4cdcd2dc0447542cf5b450eda580ff66'
const WARM = '#d99a66'
const TICKS = 'M4 22v6M12 22v6M20 22v6M28 22v6M36 22v6M44 22v6M52 22v6M60 22v6M68 22v6M76 22v6M84 22v6M92 22v6M100 22v6M108 22v6M116 22v6M124 22v6M132 22v6M140 22v6M148 22v6M156 22v6M164 22v6M172 22v6M180 22v6M188 22v6M196 22v6M204 22v6M212 22v6M220 22v6M228 22v6M236 22v6M244 22v6M252 22v6M260 22v6M268 22v6M276 22v6M284 22v6M292 22v6M300 22v6M308 22v6M316 22v6M324 22v6'
const DOTS = [4, 44, 84, 124, 204, 244, 284, 324]

const centre = { textAlign: 'center' }
const name = { color: '#ddd', fontSize: TYPE.base }
const dim = { color: '#666', fontSize: TYPE.tag }
const hr = { borderTop: '1px solid #222', margin: '32px 0' }

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{children}</a>
)

export default function Radio() {
  return (
    <div style={pageWrap}>
      <div style={{ ...inner, ...centre }}>
        <PixelTitle />
        <p style={{ ...mutedStyle, letterSpacing: 6, margin: 0 }}>radio</p>

        <svg viewBox="0 0 328 44" aria-hidden="true" style={{ display: 'block', width: '100%', maxWidth: 440, margin: '22px auto 4px' }}>
          <path d="M4 28H324" stroke="#47707a" strokeWidth="1.5" />
          <path d={TICKS} stroke="#47707a" strokeWidth="1" />
          {DOTS.map(x => <circle key={x} cx={x} cy="14" r="1.6" fill="#47707a" />)}
          <path d="M164 6V34" stroke={WARM} strokeWidth="3" />
        </svg>
        <div style={{ ...dim, display: 'flex', justifyContent: 'space-between', maxWidth: 440, margin: '0 auto 34px' }}>
          <span>dub</span><span>organic</span><span>quiet</span><span>mesh</span>
        </div>

        <div style={name}>susurrosdamarzia</div>
        <div style={mutedStyle}>own works</div>
        <div style={{ ...name, marginTop: 18 }}>Azamat Agraba</div>
        <div style={mutedStyle}>OPUS 1</div>
        <div style={{ ...name, marginTop: 18 }}>Seren Deep</div>
        <div style={mutedStyle}>Sunday Walk</div>

        <div style={hr} />

        <div style={mutedStyle}>tune in · call id</div>
        <div style={{ color: WARM, fontSize: TYPE.small, wordBreak: 'break-all', userSelect: 'all' }}>{CALL_ID}</div>
        <p style={{ ...mutedStyle, margin: '18px 0 6px' }}>not a web stream: you need Reticulum.</p>
        <div>
          <Ext href="https://github.com/fr33n0w/radio-lxst/releases/latest">get the player</Ext>
          <span style={{ color: MUTED }}> · </span>
          <Link to="/start-here" style={linkStyle}>what is reticulum?</Link>
        </div>

        <div style={hr} />

        <div style={dim}>OPUS 1 · CC BY-NC-ND 4.0</div>
        <div>
          <Ext href="https://azamatagraba.bandcamp.com/album/opus-1">album</Ext>
          <span style={{ color: MUTED }}> · </span>
          <Ext href="https://creativecommons.org/licenses/by-nc-nd/4.0/">licence</Ext>
        </div>
        <div style={{ ...dim, marginTop: 14 }}>Sunday Walk · CC BY 4.0</div>
        <div>
          <Ext href="https://serendeept.bandcamp.com/track/sunday-walk">track</Ext>
          <span style={{ color: MUTED }}> · </span>
          <Ext href="https://creativecommons.org/licenses/by/4.0/">licence</Ext>
        </div>
        <p style={{ ...dim, margin: '14px 0 24px' }}>on air when the station is running · test</p>
        <div style={{ marginBottom: 18 }}>
          <Link to="/support" style={linkStyle}>music i support</Link>
        </div>
        <Link to="/" style={linkStyle}>back</Link>
      </div>
    </div>
  )
}
