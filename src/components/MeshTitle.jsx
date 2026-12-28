import MeshText from './originkit/ui/meshtexthover'
import { TEAL } from '../styles'

// Folga de cada lado do título, para a malha se deformar sem cortar.
const TITLE_PAD = 26

// Título "raw / mesh" do início e do support. Duas linhas porque "rawmesh" a
// 96px era cortado no telemóvel. 57.7px é a largura de um carácter do monospace.
export default function MeshTitle() {
  return (
    <h1 aria-label="rawmesh" style={{ margin: 0, marginBottom: 4, marginLeft: -TITLE_PAD, textAlign: 'left' }}>
      {['raw', 'mesh'].map(line => (
        <div key={line} aria-hidden="true" style={{ height: 104, width: Math.round(line.length * 57.7) + TITLE_PAD * 2 }}>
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
    </h1>
  )
}
