import { TEAL } from '../styles'

// "rawmesh" nas mesmas letras em blocos da página NomadNet.
const PATH = 'M41 0h1v2h-1zM42 0h1v2h-1zM0 2h1v2h-1zM1 2h1v2h-1zM2 2h1v2h-1zM3 2h1v2h-1zM4 3h1v1h-1zM7 2h1v1h-1zM8 2h1v1h-1zM9 2h1v2h-1zM10 3h1v1h-1zM12 2h1v2h-1zM13 2h1v2h-1zM17 2h1v2h-1zM18 2h1v2h-1zM20 2h1v2h-1zM21 2h1v2h-1zM22 2h1v2h-1zM23 2h1v2h-1zM24 3h1v1h-1zM25 2h1v2h-1zM26 3h1v1h-1zM29 3h1v1h-1zM30 2h1v2h-1zM31 2h1v1h-1zM32 2h1v2h-1zM33 3h1v1h-1zM35 3h1v1h-1zM36 2h1v2h-1zM37 2h1v1h-1zM38 2h1v2h-1zM39 3h1v1h-1zM41 2h1v2h-1zM42 2h1v2h-1zM43 2h1v2h-1zM44 2h1v2h-1zM45 3h1v1h-1zM0 4h1v2h-1zM1 4h1v2h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 5h1v1h-1zM7 4h1v2h-1zM8 4h1v1h-1zM9 4h1v2h-1zM10 4h1v2h-1zM12 4h1v2h-1zM13 4h1v2h-1zM15 4h1v2h-1zM17 4h1v2h-1zM18 4h1v2h-1zM20 4h1v2h-1zM21 4h1v2h-1zM23 4h1v2h-1zM24 4h1v2h-1zM26 4h1v2h-1zM27 4h1v2h-1zM29 4h1v2h-1zM30 4h1v2h-1zM31 5h1v1h-1zM32 4h1v2h-1zM33 4h1v1h-1zM35 4h1v1h-1zM36 4h1v2h-1zM37 5h1v1h-1zM38 5h1v1h-1zM39 5h1v1h-1zM41 4h1v2h-1zM42 4h1v2h-1zM44 4h1v2h-1zM45 4h1v2h-1zM0 6h1v2h-1zM1 6h1v2h-1zM6 6h1v1h-1zM7 6h1v2h-1zM8 7h1v1h-1zM9 6h1v2h-1zM10 6h1v2h-1zM12 6h1v1h-1zM13 6h1v2h-1zM14 7h1v1h-1zM15 6h1v2h-1zM16 7h1v1h-1zM17 6h1v2h-1zM18 6h1v1h-1zM20 6h1v2h-1zM21 6h1v2h-1zM23 6h1v2h-1zM24 6h1v2h-1zM26 6h1v2h-1zM27 6h1v2h-1zM29 6h1v1h-1zM30 6h1v2h-1zM31 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM35 7h1v1h-1zM36 7h1v1h-1zM37 7h1v1h-1zM38 6h1v2h-1zM39 6h1v1h-1zM41 6h1v2h-1zM42 6h1v2h-1zM44 6h1v2h-1zM45 6h1v2h-1z'

export default function PixelTitle() {
  return (
    <h1 style={{ margin: '0 0 14px' }}>
      <svg viewBox="0 0 46 8" role="img" aria-label="rawmesh" fill={TEAL}
        shapeRendering="crispEdges" style={{ display: 'block', width: '100%', maxWidth: 440, margin: '0 auto' }}>
        <path d={PATH} />
      </svg>
    </h1>
  )
}
