import { createPolicy } from './engine.mjs'

async function request(path, readBody) {
  const url = new URL(path, import.meta.url)
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        cache: attempt === 0 ? 'default' : 'reload',
        signal: AbortSignal.timeout(60000),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await readBody(response)
    } catch (error) {
      if (attempt === 1) {
        const reason = error.name === 'TimeoutError' ? 'Timed out' : error.message
        throw new Error(`Could not load ${url.pathname.split('/').pop()} (${reason}).`)
      }
    }
  }
}

let policy
self.onmessage = async ({ data: { id, fen } }) => {
  try {
    policy ??= (async () => {
      const manifest = await request('./model.json', response => response.json())
      const weights = await request(manifest.weights, response => response.arrayBuffer())
      return createPolicy(manifest, weights)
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
