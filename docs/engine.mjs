import { Chess } from './vendor/chess.mjs'

const pieces = 'pnbrqk'
const files = 'abcdefgh'

function features(fen) {
  const [placement, turn, rights, ep] = fen.split(' ')
  const planes = new Float32Array(768)
  const metadata = new Float32Array(13)
  let index = 0
  for (const piece of placement.replaceAll('/', '')) {
    if (piece >= '1' && piece <= '8') {
      index += Number(piece)
    } else {
      const lower = piece.toLowerCase()
      const plane = pieces.indexOf(lower) + (piece === lower ? 6 : 0)
      const square = (7 - (index >> 3)) * 8 + (index & 7)
      planes[plane * 64 + square] = 1
      index++
    }
  }
  metadata[0] = Number(turn === 'w')
  for (const [i, right] of [...'KQkq'].entries()) {
    metadata[i + 1] = Number(rights.includes(right))
  }
  if (ep !== '-') metadata[5 + files.indexOf(ep[0])] = 1
  return { planes, metadata }
}

// chess.js omits en passant targets when no legal capture exists.
// The training encoder records the target after every double pawn push.
export function modelFen(game, move) {
  const fen = game.fen().split(' ')
  if (move?.piece === 'p' && Math.abs(move.from[1] - move.to[1]) === 2) {
    fen[3] = move.from[0] + (Number(move.from[1]) + Number(move.to[1])) / 2
  }
  return fen.join(' ')
}

export function createPolicy(manifest, buffer) {
  const data = new DataView(buffer)
  const tensors = {}
  for (const [name, { shape, offset }] of Object.entries(manifest.tensors)) {
    const length = shape.reduce((a, b) => a * b, 1)
    const values = Float32Array.from({ length }, (_, i) => data.getFloat32((offset + i) * 4, true))
    tensors[name] = { shape, values }
  }

  function conv(input, size, stride, name) {
    const { shape: [channels, inputs], values: weights } = tensors[name + '.weight']
    const bias = tensors[name + '.bias'].values
    const width = Math.ceil(size / stride)
    const output = new Float32Array(channels * width * width)
    for (let c = 0; c < channels; c++) {
      for (let y = 0; y < width; y++) {
        for (let x = 0; x < width; x++) {
          let sum = bias[c]
          for (let i = 0; i < inputs; i++) {
            for (let ky = 0; ky < 3; ky++) {
              const iy = y * stride + ky - 1
              if (iy < 0 || iy >= size) continue
              for (let kx = 0; kx < 3; kx++) {
                const ix = x * stride + kx - 1
                if (ix < 0 || ix >= size) continue
                sum += input[(i * size + iy) * size + ix] *
                  weights[((c * inputs + i) * 3 + ky) * 3 + kx]
              }
            }
          }
          output[(c * width + y) * width + x] = sum
        }
      }
    }
    return output
  }

  function linear(input, name) {
    const { shape: [rows, cols], values: weights } = tensors[name + '.weight']
    const bias = tensors[name + '.bias'].values
    return Float32Array.from({ length: rows }, (_, row) => {
      let sum = bias[row]
      for (let col = 0; col < cols; col++) sum += weights[row * cols + col] * input[col]
      return sum
    })
  }

  const relu = value => Math.max(0, value)
  function encode(fen, head) {
    const { planes, metadata } = features(fen)
    let spatial = conv(planes, 8, 2, 'spatial.0').map(relu)
    for (const block of ['spatial.2.layers', 'spatial.3.layers']) {
      const hidden = conv(spatial, 4, 1, block + '.0').map(relu)
      const residual = conv(hidden, 4, 1, block + '.2')
      spatial = spatial.map((value, i) => relu(value + residual[i]))
    }
    const input = new Float32Array(spatial.length + metadata.length)
    input.set(spatial)
    input.set(metadata, spatial.length)
    const embedding = linear(linear(input, 'backbone.0').map(relu), head)
    const norm = Math.max(1e-12, Math.hypot(...embedding))
    return embedding.map(value => value / norm)
  }

  return function scoreMoves(fen) {
    const game = new Chess(fen)
    const query = encode(fen, 'query')
    return game.moves({ verbose: true }).map(move => {
      game.move(move)
      const key = encode(modelFen(game, move), 'candidate')
      game.undo()
      const score = key.reduce((sum, value, i) => sum + value * query[i], 0)
      return { from: move.from, to: move.to, promotion: move.promotion, score }
    })
  }
}
