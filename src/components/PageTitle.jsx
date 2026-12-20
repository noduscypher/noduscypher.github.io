import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// nome de cada pagina no separador do browser e nos favoritos
const NAMES = {
  '/': '', '/about': 'about', '/content-policy': 'content policy', '/radio': 'radio',
  '/support': 'music i support', '/start-here': 'start here', '/start-here-pt': 'começar',
  '/library': 'library', '/network': 'people', '/contacts': 'contacts', '/crapo': 'crapô',
  '/rock-paper-scissors': 'rock paper scissors', '/minesweeper': 'minesweeper', '/pacman': 'pacman',
  '/rnspt': 'rnspt',
}

export default function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1')
    const name = path.startsWith('/rnspt/') ? 'rnspt' : NAMES[path] ?? 'not found'
    document.title = name ? `rawmesh · ${name}` : 'rawmesh'
  }, [pathname])
  return null
}
