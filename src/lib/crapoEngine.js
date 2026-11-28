// Crapô (crapette / russian bank) — motor do jogo, sem interface.
// Mesmo ficheiro usado no React e colado em rawmesh-neocities/crapo.html,
// por isso: sem imports, sem JSX, sem nada do browser. Só funções.
//
// Jogador 0 = humano, jogador 1 = computador.
// Carta: { r: 1..13, s: 0..3 }  (s: 0 ♠, 1 ♥, 2 ♣, 3 ♦ ; vermelhas = s ímpar)
//
// Localização de uma pilha (loc):
//   { k: 'crap', p }        pilha de crapette do jogador p (topo à vista)
//   { k: 'waste', p }       descarte do jogador p
//   { k: 'stock', p }       baralho de compra do jogador p
//   { k: 'tab', i }         casa i (0..7), partilhada pelos dois jogadores
//   { k: 'found', i }       fundação i (0..7), Ás a Rei, por naipe

export const SUITS = ['♠', '♥', '♣', '♦']
export const RANKS = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
export const isRed = (c) => c.s % 2 === 1
export const cardLabel = (c) => RANKS[c.r] + SUITS[c.s]

// turnos seguidos sem progresso => empate. Folgado de propósito: dar a volta
// ao baralho duas vezes à espera de uma carta é normal no crapô.
const STALL_LIMIT = 150

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = a[i]; a[i] = a[j]; a[j] = t
  }
  return a
}

export function newGame() {
  const deck = []
  for (let d = 0; d < 2; d++)
    for (let s = 0; s < 4; s++)
      for (let r = 1; r <= 13; r++) deck.push({ r, s })
  shuffle(deck)

  const houses = []
  const players = [0, 1].map(() => {
    const crap = deck.splice(0, 13)
    for (let i = 0; i < 4; i++) houses.push(deck.splice(0, 1))
    const stock = deck.splice(0, 35)
    return { crap, stock, waste: [] }
  })

  return {
    players,
    houses,
    found: Array.from({ length: 8 }, () => []),
    turn: 0,
    over: null,        // { winner: 0 | 1 | -1 }  (-1 = empate)
    aiMoves: 0,
    stall: 0,
    best: [0, -13, -13, -48, -48], // 48 = crapette 13 + baralho 35
  }
}

export function pileAt(g, loc) {
  switch (loc.k) {
    case 'crap': return g.players[loc.p].crap
    case 'waste': return g.players[loc.p].waste
    case 'stock': return g.players[loc.p].stock
    case 'tab': return g.houses[loc.i]
    default: return g.found[loc.i]
  }
}

export function topCard(g, loc) {
  const pile = pileAt(g, loc)
  return pile.length ? pile[pile.length - 1] : null
}

export function sameLoc(a, b) {
  return !!a && !!b && a.k === b.k && a.p === b.p && a.i === b.i
}

// Origens jogáveis do jogador p: topo da sua crapette, do seu descarte
// e de qualquer uma das 8 casas.
export function sourcesOf(g, p) {
  const out = []
  if (g.players[p].crap.length) out.push({ k: 'crap', p })
  if (g.players[p].waste.length) out.push({ k: 'waste', p })
  for (let i = 0; i < 8; i++) if (g.houses[i].length) out.push({ k: 'tab', i })
  return out
}

// Cartas que o jogador p ainda tem (crapette + baralho + descarte).
export function cardsLeft(g, p) {
  const P = g.players[p]
  return P.crap.length + P.stock.length + P.waste.length
}

// A crapette tem prioridade: enquanto o topo tiver onde ir, quem joga não
// pode virar cartas nem usar o descarte.
export function mustPlayCrap(g) {
  const loc = { k: 'crap', p: g.turn }
  return g.players[g.turn].crap.length > 0 && legalDests(g, loc).length > 0
}

// Destinos legais, para quem tem a vez, da carta no topo da pilha `from`.
export function legalDests(g, from) {
  const p = g.turn
  const o = 1 - p
  // as fundações não se mexem; crapette e descarte só os do próprio
  if (from.k === 'found' || from.k === 'stock') return []
  if (from.k !== 'tab' && from.p !== p) return []
  const c = topCard(g, from)
  if (!c) return []
  if (from.k === 'waste' && mustPlayCrap(g)) return []
  const out = []

  // fundações: Ás em fundação vazia, depois o mesmo naipe a subir
  for (let i = 0; i < 8; i++) {
    const pile = g.found[i]
    if (pile.length === 0) {
      if (c.r === 1) out.push({ k: 'found', i }) // todas as vazias são destino possível
    } else {
      const t = pile[pile.length - 1]
      if (t.s === c.s && t.r === c.r - 1) out.push({ k: 'found', i })
    }
  }

  // casas (partilhadas): descer alternando cor; vazia aceita qualquer
  for (let i = 0; i < 8; i++) {
    if (from.k === 'tab' && from.i === i) continue
    const pile = g.houses[i]
    if (pile.length === 0) {
      // com cartas na crapette, o descarte não pode encher uma casa vazia
      if (from.k === 'waste' && g.players[p].crap.length > 0) continue
      // mover a única carta de uma casa para outra vazia não muda nada
      if (from.k === 'tab' && g.houses[from.i].length === 1) continue
      out.push({ k: 'tab', i })
    } else {
      const t = pile[pile.length - 1]
      if (isRed(t) !== isRed(c) && t.r === c.r + 1) out.push({ k: 'tab', i })
    }
  }

  // crapette e descarte do adversário: mesmo naipe, um acima ou um abaixo
  const oc = topCard(g, { k: 'crap', p: o })
  if (oc && oc.s === c.s && Math.abs(oc.r - c.r) === 1) out.push({ k: 'crap', p: o })
  const ow = topCard(g, { k: 'waste', p: o })
  if (ow && ow.s === c.s && Math.abs(ow.r - c.r) === 1) out.push({ k: 'waste', p: o })

  return out
}

function hasMove(g, p) {
  return sourcesOf(g, p).some((s) => legalDests(g, s).length > 0)
}

// Progresso = fundações a crescer, ou uma crapette ou o total de cartas de
// um jogador a chegar a um novo mínimo.
// Só conta o melhor valor já visto, para as cartas que vão e voltam entre
// jogadores não adiarem o empate para sempre.
export function endTurn(g) {
  const now = [
    g.found.reduce((n, pile) => n + pile.length, 0),
    -g.players[0].crap.length,
    -g.players[1].crap.length,
    -cardsLeft(g, 0),
    -cardsLeft(g, 1),
  ]
  const better = now.some((v, i) => v > g.best[i])
  g.best = now.map((v, i) => Math.max(v, g.best[i]))
  g.stall = better ? 0 : g.stall + 1
  g.turn = 1 - g.turn
  g.aiMoves = 0
  if (g.stall >= STALL_LIMIT) g.over = { winner: -1 }
}

// Executa a jogada. Devolve true se foi aplicada.
export function move(g, from, to) {
  if (g.over) return false
  const ok = legalDests(g, from).some((d) => sameLoc(d, to))
  if (!ok) return false
  const card = pileAt(g, from).pop()
  pileAt(g, to).push(card)
  // ganha quem se livrar de todas as cartas
  if (cardsLeft(g, g.turn) === 0) g.over = { winner: g.turn }
  return true
}

// Vira uma carta do baralho para o descarte.
// Se o baralho acabou, o descarte volta a ser baralho.
// O turno só continua se a carta virada puder ser jogada logo.
// Devolve false se não deixar virar (há uma carta da crapette para jogar).
export function flip(g) {
  if (g.over || mustPlayCrap(g)) return false
  const P = g.players[g.turn]
  if (P.stock.length === 0) {
    if (P.waste.length === 0) { endTurn(g); return true }
    P.stock = P.waste.reverse()
    P.waste = []
  }
  P.waste.push(P.stock.pop())
  if (legalDests(g, { k: 'waste', p: g.turn }).length === 0) endTurn(g)
  return true
}

// Se o jogador da vez não tem jogadas nem baralho, passa a vez.
export function autoPass(g) {
  if (g.over) return false
  const P = g.players[g.turn]
  if (P.stock.length === 0 && P.waste.length === 0 && !hasMove(g, g.turn)) {
    endTurn(g)
    return true
  }
  return false
}

// --- computador ---------------------------------------------------------

function pickAiMove(g) {
  const p = 1
  const crap = { k: 'crap', p }
  const waste = { k: 'waste', p }
  const houses = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: 'tab', i })).filter((l) => pileAt(g, l).length)
  const pick = (from, pred) => {
    if (!pileAt(g, from).length) return null
    const d = legalDests(g, from).find(pred)
    return d ? { from, to: d } : null
  }
  const isFound = (d) => d.k === 'found'
  const isHouse = (d) => d.k === 'tab'
  const isFullHouse = (d) => d.k === 'tab' && pileAt(g, d).length > 0
  const isOpp = (d) => d.k === 'crap' || d.k === 'waste'

  // 1. crapette para fundação
  let m = pick(crap, isFound)
  if (m) return m
  // 2. descarte / casas para fundação
  m = pick(waste, isFound)
  if (m) return m
  for (const h of houses) { m = pick(h, isFound); if (m) return m }
  // 3. crapette para uma casa (de preferência não vazia)
  m = pick(crap, isFullHouse) || pick(crap, isHouse)
  if (m) return m
  // 4. descarregar em cima do adversário: crapette, descarte, casas
  m = pick(crap, isOpp) || pick(waste, isOpp)
  if (m) return m
  for (const h of houses) { m = pick(h, isOpp); if (m) return m }
  // 5. descarte para uma casa
  m = pick(waste, isFullHouse) || pick(waste, isHouse)
  if (m) return m
  // 6. libertar uma casa de uma só carta
  for (const h of houses) {
    if (pileAt(g, h).length !== 1) continue
    m = pick(h, isFullHouse)
    if (m) return m
  }
  // 7. mudar uma carta de casa só se a que fica por baixo passar a servir
  //    (assim há sempre progresso a seguir e não anda em círculos)
  for (const h of houses) {
    const pile = pileAt(g, h)
    if (pile.length < 2) continue
    for (const d of legalDests(g, h).filter(isFullHouse)) {
      pileAt(g, d).push(pile.pop())
      const useful = legalDests(g, h).some((x) => isFound(x) || isOpp(x))
        || (g.players[p].crap.length > 0 && legalDests(g, crap).some((x) => sameLoc(x, h)))
      pile.push(pileAt(g, d).pop())
      if (useful) return { from: h, to: d }
    }
  }
  return null
}

// Uma ação do computador (uma jogada ou uma viragem). Devolve texto curto.
export function aiStep(g) {
  if (g.over || g.turn !== 1) return ''
  if (autoPass(g)) return 'computer has no moves'
  if (g.aiMoves < 80) {
    const m = pickAiMove(g)
    if (m) {
      const label = cardLabel(topCard(g, m.from))
      move(g, m.from, m.to)
      g.aiMoves++
      return 'computer plays ' + label
    }
  }
  if (mustPlayCrap(g)) {
    const from = { k: 'crap', p: 1 }
    const label = cardLabel(topCard(g, from))
    move(g, from, legalDests(g, from)[0])
    return 'computer plays ' + label
  }
  flip(g)
  return 'computer turns a card'
}
