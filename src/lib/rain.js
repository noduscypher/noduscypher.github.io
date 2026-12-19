// chuva de katakana (o estilo Matrix), discreta, por trás do texto
export function startRain() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'rain'
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none'
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  const SIZE = 15
  const DENSITY = 0.38 // parte das colunas com letras a cair
  const GLYPHS = Array.from({ length: 56 }, (_, i) => String.fromCharCode(0xff66 + i)).join('') + '0123456789'
  const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
  let drops = []
  let last = 0
  let raf = 0

  function newDrop(col, anywhere) {
    return {
      col,
      y: anywhere ? Math.random() * (window.innerHeight / SIZE) : -Math.random() * 30,
      speed: 0.25 + Math.random() * 0.45,
      chars: Array.from({ length: 8 + Math.floor(Math.random() * 14) }, glyph),
    }
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    drops = []
    for (let c = 0; c < Math.floor(window.innerWidth / SIZE); c++) {
      if (Math.random() < DENSITY) drops.push(newDrop(c, true))
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    if (now - last < 66 || calm.matches) return
    last = now
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    ctx.font = `${SIZE - 2}px ui-monospace, monospace`
    ctx.textAlign = 'center'
    drops.forEach((d, i) => {
      d.y += d.speed
      if (Math.random() < 0.12) d.chars[Math.floor(Math.random() * d.chars.length)] = glyph()
      d.chars.forEach((ch, k) => {
        const y = (Math.floor(d.y) - k) * SIZE
        if (y < -SIZE || y > window.innerHeight + SIZE) return
        ctx.fillStyle = `rgba(121, 221, 187, ${k === 0 ? 0.5 : 0.22 * (1 - k / d.chars.length)})`
        ctx.save()
        ctx.translate(d.col * SIZE + SIZE / 2, y)
        ctx.scale(-1, 1) // espelhadas, como no filme
        ctx.fillText(ch, 0, 0)
        ctx.restore()
      })
      if ((d.y - d.chars.length) * SIZE > window.innerHeight) drops[i] = newDrop(d.col, false)
    })
  }

  resize()
  window.addEventListener('resize', resize)
  raf = requestAnimationFrame(frame)

  return function stop() {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    canvas.remove()
  }
}
