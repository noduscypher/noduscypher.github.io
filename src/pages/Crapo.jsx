import { useEffect, useReducer, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { TEAL, MUTED, TYPE, pageWrap, inner } from '../styles'
import {
  newGame, pileAt, topCard, sameLoc, legalDests, move, flip, autoPass, aiStep, mustPlayCrap,
  isRed, cardLabel, SUITS, RANKS,
} from '../lib/crapoEngine'

const BLOCKED = 'play your crapô card first'
const RED = '#e48a8a'
const INK = '#cccccc'
const GAP = 6

const FAN = 17 // altura visível de cada carta tapada numa casa

// Margem que sobrepõe uma carta à anterior (a % é sobre a largura; 5:7 = 140%).
const overlap = `calc(-140% + ${FAN}px)`

// Uma posição do tabuleiro. `card` é a carta do topo (ou null), `filled`
// desenha o verso (baralho de compra). Sem contadores, de propósito.
function Slot({ card, back, filled, selected, target, onClick, title, style, inHouse }) {
  const clickable = !!onClick
  const base = {
    position: 'relative',
    width: '100%',
    aspectRatio: '5 / 7',
    flexShrink: 0,
    minWidth: 0,
    padding: inHouse ? '3px 0 0' : 0,
    display: 'flex',
    alignItems: inHouse ? 'flex-start' : 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
    fontSize: 'clamp(11px, 3.1vw, 15px)',
    lineHeight: 1,
    cursor: clickable ? 'pointer' : 'default',
    userSelect: 'none',
    background: '#181818',
    border: '1px solid #333',
    color: INK,
  }
  if (!card && !(back && filled)) { base.background = 'transparent'; base.border = '1px dashed #262626' }
  if (back && filled) base.background = 'repeating-linear-gradient(45deg, #151515 0 4px, #1b1b1b 4px 8px)'
  if (card && isRed(card)) base.color = RED
  if (selected) { base.border = `1px solid ${TEAL}`; base.background = '#10201b' }
  if (target) { base.border = `1px dashed ${TEAL}`; base.background = card ? '#10201b' : '#0d1a16' }

  return (
    <button type="button" title={title} aria-label={title} onClick={onClick} disabled={!clickable} style={{ ...base, ...style }}>
      {card ? RANKS[card.r] + SUITS[card.s] : null}
    </button>
  )
}

const row = {
  display: 'grid',
  gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
  gap: GAP,
}

export default function Crapo() {
  const [g, setG] = useState(newGame)

  const [tick, bump] = useReducer((n) => n + 1, 0)
  const [sel, setSel] = useState(null)
  const [msg, setMsg] = useState('')
  const [score, setScore] = useState({ w: 0, l: 0, d: 0 })
  const counted = useRef(false)

  function settle() {
    if (g.over && !counted.current) {
      counted.current = true
      setScore((s) => ({
        w: s.w + (g.over.winner === 0 ? 1 : 0),
        l: s.l + (g.over.winner === 1 ? 1 : 0),
        d: s.d + (g.over.winner === -1 ? 1 : 0),
      }))
    }
    bump()
  }

  function newRound() {
    setG(newGame())
    counted.current = false
    setSel(null)
    setMsg('')
    bump()
  }

  // vez do computador: uma ação de cada vez, com pausa
  useEffect(() => {
    if (g.over || g.turn !== 1) return undefined
    const t = setTimeout(() => {
      setMsg(aiStep(g))
      settle()
    }, 520)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const mine = (loc) => loc.k === 'tab' || (loc.p === 0 && (loc.k === 'crap' || loc.k === 'waste'))
  const dests = sel ? legalDests(g, sel) : []
  const isTarget = (loc) => dests.some((d) => sameLoc(d, loc))

  function press(loc) {
    if (g.over || g.turn !== 0) return
    if (sel) {
      if (sameLoc(sel, loc)) { setSel(null); return }
      if (isTarget(loc)) {
        const label = cardLabel(topCard(g, sel))
        move(g, sel, loc)
        setSel(null)
        setMsg(g.over ? '' : 'played ' + label)
        if (!g.over) autoPass(g)
        settle()
        return
      }
    }
    if (mine(loc) && topCard(g, loc)) {
      setSel(loc)
      if (loc.k === 'waste' && mustPlayCrap(g)) setMsg(BLOCKED)
    } else setSel(null)
  }

  function turnCard() {
    if (g.over || g.turn !== 0) return
    if (mustPlayCrap(g)) { setSel(null); setMsg(BLOCKED); return }
    setSel(null)
    flip(g)
    if (!g.over && g.turn === 0) setMsg('you can play that card')
    else setMsg('')
    if (!g.over) autoPass(g)
    settle()
  }

  // linha de um jogador: crapette, descarte e baralho
  function side(p, name) {
    const interactive = p === 0
    const crap = { k: 'crap', p }
    const waste = { k: 'waste', p }
    const slot = (loc, title) => (
      <Slot
        card={topCard(g, loc)}
        title={title}
        selected={sameLoc(sel, loc)}
        target={isTarget(loc)}
        onClick={interactive || isTarget(loc) ? () => press(loc) : undefined}
      />
    )
    return (
      <div style={{ ...row, alignItems: 'center' }}>
        <span style={{ gridColumn: '1 / 6', color: MUTED, fontSize: 13 }}>{name} · crapô, waste, stock</span>
        {slot(crap, `${name} crapette`)}
        {slot(waste, `${name} waste`)}
        <Slot
          back
          filled={g.players[p].stock.length > 0}
          title={`${name} stock`}
          onClick={interactive && g.turn === 0 && !g.over ? turnCard : undefined}
        />
      </div>
    )
  }

  // uma casa: todas as cartas à vista, só a de cima se joga
  function house(i) {
    const loc = { k: 'tab', i }
    const pile = pileAt(g, loc)
    const live = !g.over && g.turn === 0
    return (
      <div key={i} style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {pile.slice(0, -1).map((c, n) => (
          <div
            key={n}
            onClick={live ? () => press(loc) : undefined}
            style={{
              aspectRatio: '5 / 7',
              flexShrink: 0,
              marginTop: n ? overlap : 0,
              paddingTop: 3,
              textAlign: 'center',
              fontSize: 'clamp(11px, 3.1vw, 15px)',
              lineHeight: 1,
              background: '#141414',
              border: '1px solid #2a2a2a',
              color: isRed(c) ? RED : INK,
              cursor: live ? 'pointer' : 'default',
              userSelect: 'none',
            }}
          >
            {cardLabel(c)}
          </div>
        ))}
        <Slot
          inHouse
          card={topCard(g, loc)}
          title={`house ${i + 1}`}
          selected={sameLoc(sel, loc)}
          target={isTarget(loc)}
          onClick={live ? () => press(loc) : undefined}
          style={pile.length > 1 ? { marginTop: overlap } : undefined}
        />
      </div>
    )
  }

  let status
  if (g.over) {
    status = g.over.winner === 0 ? 'you got rid of all your cards.'
      : g.over.winner === 1 ? 'the computer got rid of all its cards.'
      : 'blocked · draw.'
  } else if (g.turn === 0) {
    status = msg && !msg.startsWith('computer') ? msg : 'your turn'
  } else {
    status = msg.startsWith('computer') ? msg : 'computer is playing…'
  }

  return (
    <div style={pageWrap}>
      <div style={inner}>

        <p style={{ color: MUTED, fontSize: TYPE.small, marginBottom: 32 }}>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none' }}>rawmesh</Link>
          <span style={{ color: MUTED }}> · crapô</span>
        </p>

        <h1 style={{ color: '#cccccc', fontSize: TYPE.title, fontWeight: 'normal', margin: '0 0 8px', letterSpacing: 1 }}>
          crapô
        </h1>
        <p style={{ color: MUTED, fontSize: TYPE.small, margin: '0 0 32px' }}>
          crapette · you vs the computer · no accounts, no history
        </p>

        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 16, fontSize: TYPE.base }}>
          <a href="#" onClick={(e) => { e.preventDefault(); newRound() }} style={{ color: TEAL, textDecoration: 'none' }}>
            new game
          </a>
          <span style={{ color: MUTED }}>
            you {score.w} · computer {score.l}{score.d ? ` · draws ${score.d}` : ''}
          </span>
        </div>

        <div style={{ background: '#0a0a0a', border: '1px solid #222', padding: 10, display: 'flex', flexDirection: 'column', gap: 14 }}>

          {side(1, 'computer')}

          <div>
            <p style={{ color: MUTED, fontSize: 13, margin: '0 0 6px' }}>foundations · ace to king, by suit</p>
            <div style={row}>
              {g.found.map((_, i) => {
                const l = { k: 'found', i }
                return (
                  <Slot
                    key={i}
                    card={topCard(g, l)}
                    title={`foundation ${i + 1}`}
                    target={isTarget(l)}
                    onClick={isTarget(l) ? () => press(l) : undefined}
                  />
                )
              })}
            </div>
          </div>

          <div>
            <p style={{ color: MUTED, fontSize: 13, margin: '0 0 6px' }}>houses · shared by both players</p>
            <div style={{ ...row, alignItems: 'start', minHeight: 150 }}>
              {g.houses.map((_, i) => house(i))}
            </div>
          </div>

          {side(0, 'you')}

        </div>

        <p style={{ color: g.over ? TEAL : MUTED, fontSize: TYPE.small, margin: '16px 0 0', minHeight: 28 }}>
          {status}
        </p>
        <p style={{ color: MUTED, fontSize: TYPE.small, margin: '0' }}>
          tap a card, then tap where it goes · tap your stock to turn a card
        </p>

        <details style={{ marginTop: 24, color: MUTED, fontSize: TYPE.small, lineHeight: 1.75 }}>
          <summary style={{ cursor: 'pointer', color: TEAL, listStyle: 'none' }}>rules</summary>
          <div style={{ marginTop: 8 }}>
            <p style={{ margin: '0 0 6px' }}>two decks. each side has a crapô of 13 and a stock. eight houses in the middle are shared. first to get rid of all their cards (crapô, stock and waste) wins.</p>
            <p style={{ margin: '0 0 6px' }}>foundations: ace up to king, same suit. cards there stay.</p>
            <p style={{ margin: '0 0 6px' }}>you can move your crapô card, your waste card and the top card of any house.</p>
            <p style={{ margin: '0 0 6px' }}>houses: build down, alternating colours, one card at a time. any card can go on an empty house.</p>
            <p style={{ margin: '0 0 6px' }}>onto the other side&apos;s crapô or waste: same suit, one up or one down.</p>
            <p style={{ margin: '0 0 6px' }}>your crapô comes first. while its top card can be played, you cannot turn or play from your stock.</p>
            <p style={{ margin: '0 0 6px' }}>while you still have crapô cards, your waste card cannot go on an empty house.</p>
            <p style={{ margin: '0 0 6px' }}>turn a card from your stock when you are done. if it can be played the turn goes on, otherwise it passes. when the stock runs out, the waste is turned over and becomes the stock again.</p>
            <p style={{ margin: '0' }}>no card counts, on purpose. no penalty for missed moves. some games nobody can win: after a long time without progress it is a draw.</p>
          </div>
        </details>

        <div style={{ marginTop: 40 }}>
          <Link to="/" style={{ color: TEAL, textDecoration: 'none', fontSize: TYPE.small }}>← back</Link>
        </div>

      </div>
    </div>
  )
}
