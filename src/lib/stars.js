// estrelas cadentes discretas, por trás do texto
// para afinar: pausa entre estrelas (milissegundos), quantas ao mesmo tempo e brilho
const PAUSE_MIN = 900
const PAUSE_MAX = 2100
const AT_ONCE = 4
const GLOW = 0.6

export function startStars() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'stars'
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none'
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  let stars = []
  let timer = 0
  let raf = 0

  function resize() {
    const dpr = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function newStar() {
    const side = Math.random() < 0.5 ? 1 : -1
    const angle = ((18 + Math.random() * 20) * Math.PI) / 180
    return {
      x: window.innerWidth * (side > 0 ? Math.random() * 0.6 : 0.4 + Math.random() * 0.6),
      y: window.innerHeight * Math.random() * 0.7,
      vx: Math.cos(angle) * side,
      vy: Math.sin(angle),
      speed: 340 + Math.random() * 160,
      tail: 70 + Math.random() * 70,
      life: 1000 + Math.random() * 600,
      glow: GLOW * (0.6 + Math.random() * 0.4),
      start: null,
    }
  }

  // desenha uma estrela; devolve false quando ela acaba
  function draw(s, now) {
    if (s.start === null) s.start = now
    const t = (now - s.start) / s.life
    if (t >= 1) return false
    const travel = (s.speed * (now - s.start)) / 1000
    const hx = s.x + s.vx * travel
    const hy = s.y + s.vy * travel
    const bx = hx - s.vx * s.tail
    const by = hy - s.vy * s.tail
    const line = ctx.createLinearGradient(hx, hy, bx, by)
    line.addColorStop(0, `rgba(200, 245, 228, ${Math.sin(Math.PI * t) * s.glow})`)
    line.addColorStop(1, 'rgba(121, 221, 187, 0)')
    ctx.strokeStyle = line
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(hx, hy)
    ctx.lineTo(bx, by)
    ctx.stroke()
    return true
  }

  // só anima enquanto houver estrelas no ecrã
  function frame(now) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    stars = stars.filter((s) => draw(s, now))
    raf = stars.length ? requestAnimationFrame(frame) : 0
  }

  function spawn() {
    if (!document.hidden && !calm.matches && stars.length < AT_ONCE) {
      stars.push(newStar())
      if (!raf) raf = requestAnimationFrame(frame)
    }
    timer = setTimeout(spawn, PAUSE_MIN + Math.random() * (PAUSE_MAX - PAUSE_MIN))
  }

  resize()
  window.addEventListener('resize', resize)
  timer = setTimeout(spawn, 800)

  return function stop() {
    clearTimeout(timer)
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    canvas.remove()
  }
}
