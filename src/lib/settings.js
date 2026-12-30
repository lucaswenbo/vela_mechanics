export function decode(raw) {
  let data
  try { data = JSON.parse(raw) } catch (e) { data = null }
  if (!data || data.version !== 1) data = {}
  return {
    version: 1,
    speed: [0, 1, 2, 3].indexOf(data.speed) >= 0 ? data.speed : 2,
    mode: [0, 1, 2].indexOf(data.mode) >= 0 ? data.mode : 0
  }
}

export function preferences(storage, changed) {
  const key = 'mechanics'
  const value = decode('')
  let pending = '', busy = false
  const touched = {}
  function flush() {
    if (busy || !pending) return
    const snapshot = pending
    pending = ''
    busy = true
    function done() {
      busy = false
      flush()
    }
    try {
      storage.set({ key, value: snapshot, success() { done() }, fail() { done() }, complete() {} })
    } catch (e) { done() }
  }
  function save(field, n) {
    value[field] = n
    touched[field] = true
    pending = JSON.stringify(value)
    flush()
  }
  function restore(raw) {
    const saved = decode(raw)
    if (!touched.speed) value.speed = saved.speed
    if (!touched.mode) value.mode = saved.mode
    if (touched.speed || touched.mode) {
      pending = JSON.stringify(value)
      flush()
    }
    changed()
  }
  return { value, save, load() {
    try { storage.get({ key, success: restore, fail() {}, complete() {} }) } catch (e) { /* defaults */ }
  } }
}
