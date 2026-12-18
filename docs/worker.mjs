import { createPolicy } from './engine.mjs'

async function request(path) {
  const response = await fetch(new URL(path, import.meta.url))
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`)
  return response
}

let policy
self.onmessage = async ({ data: { id, fen } }) => {
  try {
    policy ??= (async () => {
      const manifest = await (await request('./model.json')).json()
      return createPolicy(manifest, await (await request(manifest.weights)).arrayBuffer())
    })()
    const scoreMoves = await policy
    if (!fen) {
      self.postMessage({ id })
      return
    }
    const best = scoreMoves(fen).reduce((best, move) => (
      !best || move.score > best.score ? move : best
    ), null)
    self.postMessage({ id, move: best })
  } catch (error) {
    policy = undefined
    self.postMessage({ id, error: error.message })
  }
}
