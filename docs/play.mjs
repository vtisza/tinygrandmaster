import { Chess } from './vendor/chess.mjs'
import { modelFen } from './engine.mjs'

const get = id => document.getElementById(id)
const board = get('board')
const status = get('status')
const history = get('moves')
const promotion = get('promotion')
const glyphs = { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }
const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
const game = new Chess()
let worker
let generation = 0
let side = 'w'
let selected
let last
let busy = true
let failure

function result() {
  if (game.isCheckmate()) return game.turn() === side ? 'Checkmate. TinyGrandmaster wins.' : 'Checkmate. You win.'
  if (game.isStalemate()) return 'Draw by stalemate.'
  if (game.isThreefoldRepetition()) return 'Draw by threefold repetition.'
  if (game.isInsufficientMaterial()) return 'Draw by insufficient material.'
  if (game.isDrawByFiftyMoves()) return 'Draw by the fifty-move rule.'
  return ''
}

function render(focusSquare) {
  const end = result()
  status.textContent = failure || end || (busy
    ? (game.turn() === side ? 'Loading model…' : 'TinyGrandmaster is thinking…')
    : (game.isCheck() ? 'Your turn. Check.' : 'Your turn.'))
  const targets = selected ? game.moves({ square: selected, verbose: true }) : []
  const squares = game.board().flat()
  if (side === 'b') squares.reverse()
  board.replaceChildren(...squares.map((piece, i) => {
    const row = Math.floor(i / 8)
    const col = i % 8
    const square = side === 'w' ? 'abcdefgh'[col] + (8 - row) : 'hgfedcba'[col] + (row + 1)
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.square = square
    button.className = 'square'
    button.classList.toggle('dark', (row + col) % 2 === 1)
    button.classList.toggle('last', last?.from === square || last?.to === square)
    button.classList.toggle('selected', selected === square)
    button.classList.toggle('target', targets.some(move => move.to === square))
    button.classList.toggle('occupied', Boolean(piece))
    button.setAttribute('aria-label', piece ? `${square}, ${piece.color === 'w' ? 'White' : 'Black'} ${names[piece.type]}` : square)
    if (piece) {
      const symbol = document.createElement('span')
      symbol.textContent = glyphs[piece.type]
      symbol.className = piece.color === 'w' ? 'piece-white' : ''
      symbol.setAttribute('aria-hidden', 'true')
      button.append(symbol)
    }
    for (const [show, label, value] of [[col === 0, 'rank', square[1]], [row === 7, 'file', square[0]]]) {
      if (!show) continue
      const coordinate = document.createElement('span')
      coordinate.className = 'coordinate ' + label
      coordinate.textContent = value
      coordinate.setAttribute('aria-hidden', 'true')
      button.append(coordinate)
    }
    return button
  }))
  if (focusSquare) board.querySelector(`[data-square="${focusSquare}"]`)?.focus()
}

function play(move) {
  last = game.move(move)
  selected = undefined
  promotion.hidden = true
  if (last.color === 'w') history.append(document.createElement('li'))
  const notation = document.createElement('span')
  notation.textContent = last.san
  history.lastElementChild.append(notation)
  get('empty-history').hidden = true
  history.scrollTop = history.scrollHeight
}

function askModel() {
  busy = true
  worker.postMessage({ id: generation, fen: game.turn() === side ? null : modelFen(game, last) })
}

function fail(message) {
  busy = false
  failure = `Model unavailable. Start a new game to retry. ${message || ''}`.trim()
  render()
}

function restart() {
  worker?.terminate()
  generation++
  game.reset()
  side = get('side').value
  get('player-color').textContent = side === 'w' ? 'White' : 'Black'
  get('opponent-color').textContent = side === 'w' ? 'Black' : 'White'
  selected = last = failure = undefined
  promotion.hidden = true
  history.replaceChildren()
  get('empty-history').hidden = false
  try {
    worker = new Worker(new URL('./worker.mjs', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }) => {
      if (data.id !== generation) return
      if (data.error) return fail(data.error)
      const focus = document.activeElement?.dataset.square
      try {
        if (game.turn() !== side) play(data.move)
      } catch {
        return fail('The worker returned an invalid move.')
      }
      busy = false
      render(focus)
    }
    worker.onerror = event => fail(event.message)
    askModel()
    render()
  } catch (error) {
    fail(error.message)
  }
}

function humanMove(move) {
  play(move)
  if (!result()) askModel()
  render(move.to)
}

board.addEventListener('click', event => {
  const square = event.target.closest('button')?.dataset.square
  if (!square || busy || failure || result() || !promotion.hidden || game.turn() !== side) return
  const choices = selected ? game.moves({ square: selected, verbose: true }).filter(move => move.to === square) : []
  if (choices.length === 1) return humanMove(choices[0])
  if (choices.length > 1) {
    const buttons = choices.map(move => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = names[move.promotion]
      button.onclick = () => humanMove(move)
      return button
    })
    get('choices').replaceChildren(...buttons)
    promotion.hidden = false
    buttons[0].focus()
    return
  }
  selected = selected !== square && game.get(square)?.color === side ? square : undefined
  render(square)
})

get('cancel').onclick = () => {
  promotion.hidden = true
  render(selected)
}
get('restart').onclick = restart
restart()
