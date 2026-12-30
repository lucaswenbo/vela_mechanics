// At most one live interval. Stale callbacks cannot advance a new session.
export function clock(tick, now, schedule, cancel) {
  let id = null, last, epoch = 0
  return function enable(active) {
    if (active === (id !== null)) return
    const token = ++epoch
    if (!active) {
      cancel(id)
      id = null
      return
    }
    last = now()
    id = schedule(() => {
      if (token !== epoch) return
      const time = now()
      const elapsed = Math.min(150, time - last)
      last = time
      if (elapsed > 0) tick(elapsed)
    }, 80)
  }
}
