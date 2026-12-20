// topo de pagina: um desenho ou uma pintura, o nome e uma linha a dizer o que e.
import DESENHOS from '../data/desenhos'
import { MUTED } from '../styles'

const CSS = `
.topo { display: block; width: 100%; height: auto; margin: 0 auto; font-family: ui-monospace, Consolas, monospace; font-weight: 400; letter-spacing: 0; }
.topo .luz { animation: topo-respira 5s ease-in-out infinite; }
.topo-vivo .luz { animation-name: topo-viva; }
@keyframes topo-respira { 0%, 100% { opacity: .4; } 50% { opacity: .7; } }
@keyframes topo-viva { 0%, 100% { opacity: .65; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .topo .luz { animation: none; } }
`

export default function Topo({ desenho, imagem, alt, nome, legenda }) {
  return (
    <div style={{ textAlign: 'center', margin: '0 0 32px' }}>
      <style>{CSS}</style>
      {imagem
        ? <img src={`${import.meta.env.BASE_URL}${imagem}`} alt={alt} width="1100" height="550"
            style={{ display: 'block', width: '100%', height: 'auto' }} />
        : <div dangerouslySetInnerHTML={{ __html: DESENHOS[desenho] }} />}
      <h1 style={{ color: MUTED, fontSize: 16, fontWeight: 'normal', letterSpacing: 6, margin: '8px 0 6px' }}>{nome}</h1>
      <p style={{ color: MUTED, fontSize: 15, margin: 0 }}>{legenda}</p>
    </div>
  )
}
