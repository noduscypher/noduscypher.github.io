import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { startStars } from '../lib/stars'
import { startRain } from '../lib/rain'

// quem chega vê só estrelas; o katakana fica para as páginas mais fundas
const STARS = ['/', '/library', '/radio', '/network', '/start-here', '/start-here-pt']
// nos jogos o fundo fica quieto, para não distrair
const QUIET = ['/pacman', '/minesweeper', '/crapo', '/rock-paper-scissors']

export default function Background() {
  const { pathname } = useLocation()
  const effect = QUIET.includes(pathname) ? null : STARS.includes(pathname) ? startStars : startRain
  useEffect(() => (effect ? effect() : undefined), [effect])
  return null
}
