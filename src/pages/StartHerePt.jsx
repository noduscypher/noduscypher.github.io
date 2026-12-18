import { Link } from 'react-router-dom'
import { TEAL, MUTED, pageWrap, inner, linkStyle } from '../styles'

const t = {
  "title": "começar",
  "sub": "és novo por aqui? estás no sítio certo.",
  "s1": "o que é o reticulum?",
  "p1": [
    "a maior parte das redes que usas todos os dias (internet, dados móveis, aplicações de mensagens) passa por servidores de empresas. essas empresas podem ver com quem falas, abrandar o tráfego, desligar ou simplesmente desaparecer.",
    "o reticulum funciona de outra forma. permite que os aparelhos comuniquem diretamente e em privado, sem empresa no meio, sem número de telefone e sem registo. funciona pela internet, mas também por rádio, wi-fi e outras ligações físicas, por isso continua a funcionar quando as redes habituais falham ou são cortadas.",
    "todas as mensagens são cifradas de ponta a ponta, automaticamente. és identificado por uma chave criptográfica que só tu tens. não é um nome de utilizador nem uma conta. é uma chave."
  ],
  "s2": "o que é este nó, para ti?",
  "p2": [
    "o rawmesh é um nó sempre ligado. serve páginas que abres dentro de uma aplicação reticulum: uma biblioteca, uma lista de rede, uma sala de conversa e a rádio.",
    "não encaminha o teu tráfego nem guarda mensagens por ti. a tua aplicação chega à rede pelas ligações dela."
  ],
  "s3": "do que preciso?",
  "p3": "apenas uma aplicação no telemóvel ou no computador:",
  "apps": [
    [
      "columba",
      "aplicação nativa para android. boa para ver este site, além de mensagens e chamadas de voz por bluetooth, wi-fi ou lora.",
      "https://columba.network",
      "https://github.com/noduscypher/columba-manual"
    ],
    [
      "sideband",
      "android, linux, macos e windows. boa para mensagens; ver páginas é menos evidente na interface.",
      "https://reticulum.betweentheborders.com/software/Sideband.html",
      "https://github.com/noduscypher/sideband-setup"
    ],
    [
      "meshchatx",
      "programa para computador, com mensagens e navegador de páginas.",
      "https://meshchatx.com/download",
      "https://github.com/noduscypher/meshchatx-setup"
    ],
    [
      "nomadnet",
      "interface de terminal, para quem se sente à vontade na linha de comandos.",
      null,
      null
    ]
  ],
  "p4": "instala qualquer uma. a tua identidade é criada no primeiro arranque. sem registo e sem email.",
  "s4": "três primeiros passos",
  "steps": [
    "instala uma aplicação reticulum. ela cria a tua identidade no primeiro arranque.",
    "acrescenta na aplicação uma ligação pela internet, por exemplo rns.michmesh.net, porta 7822.",
    "abre o rawmesh dentro da aplicação: 2f756995d6febcde6b850c1c005774c7:/page/index.mu"
  ]
}

const h = { color: TEAL, fontSize: 16, margin: '0 0 8px' }
const body = { color: '#aaaaaa', fontSize: 17, lineHeight: 1.75, margin: '0 0 10px', wordBreak: 'break-word' }
const item = { ...body, margin: '0 0 8px', paddingLeft: 12 }
const Ext = ({ href, children }) => <> · <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: TEAL, textDecoration: 'none' }}>{children}</a></>
const Sec = ({ title, children }) => <div style={{ marginBottom: 32 }}><p style={h}>{title}</p>{children}</div>

export default function StartHerePt() {
  return (
    <div style={pageWrap} lang="pt">
      <div style={inner}>
        <p style={{ color: MUTED, fontSize: 16, marginBottom: 32 }}>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none' }}>rawmesh</Link> · {t.title}
        </p>
        <h1 style={{ color: '#cccccc', fontSize: 22, fontWeight: 'normal', margin: '0 0 6px' }}>{t.title}</h1>
        <p style={{ color: '#777', fontSize: 15, margin: '0 0 48px' }}>
          {t.sub} <Link to="/start-here" style={{ color: TEAL, textDecoration: 'none' }}>in english</Link>
        </p>
        <Sec title={t.s1}>{t.p1.map(x => <p key={x} style={body}>{x}</p>)}</Sec>
        <Sec title={t.s2}>{t.p2.map(x => <p key={x} style={body}>{x}</p>)}</Sec>
        <Sec title={t.s3}>
          <p style={body}>{t.p3}</p>
          {t.apps.map(([name, desc, site, guide]) => (
            <p key={name} style={item}>
              <span style={{ color: '#cccccc' }}>{name}</span> · {desc}
              {site && <Ext href={site}>site</Ext>}
              {guide && <Ext href={guide}>guia (en)</Ext>}
            </p>
          ))}
          <p style={body}>{t.p4}</p>
        </Sec>
        <Sec title={t.s4}>{t.steps.map((x, i) => <p key={x} style={item}>{i + 1}. {x}</p>)}</Sec>
        <Link to="/" style={linkStyle}>← voltar</Link>
      </div>
    </div>
  )
}
