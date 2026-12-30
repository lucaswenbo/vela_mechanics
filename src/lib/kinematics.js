export const rad = Math.PI / 180
export const speeds = [0.25, 0.5, 1, 2]
export const roles = [
  ['固 齿圈', '入 太阳轮', '出 行星架'],
  ['固 太阳轮', '入 齿圈', '出 行星架'],
  ['固 行星架', '入 太阳轮', '出 齿圈']
]
export function initial() {
  return { sun: 0, ring: 0, carrier: 0, planet: 0, phase: 0 }
}

// Integrate only the input displacement. Keep the pose across clutch changes.
// 18 sun + 2 * 15 planet = 48 ring. Positive is clockwise.
export function advance(state, model, mode, degrees) {
  if (model !== 0) {
    state.phase = (state.phase + degrees) % 720
    return
  }
  const ds = mode === 1 ? 0 : degrees
  const dr = mode === 0 ? 0 : mode === 1 ? degrees : -18 * ds / 48
  const dc = (18 * ds + 48 * dr) / 66
  state.sun = (state.sun + ds) % 360
  state.ring = (state.ring + dr) % 360
  state.carrier = (state.carrier + dc) % 360
  state.planet = (state.planet + dc - 18 / 15 * (ds - dc)) % 360
}

// Eight illustrative oscillations per cage turn. Release half a tooth
// at each centre crossing, in the rotating frame.
export function tourbillon(phase, out) {
  out.frame = phase/2
  out.swing = 105*Math.sin(phase*4*rad)
  out.balance = out.frame + out.swing
  out.escape = out.frame + Math.floor(phase/45)*22.5
}
