import test from 'node:test'
import assert from 'node:assert/strict'
import { clock } from '../src/lib/clock.js'
import { decode, preferences } from '../src/lib/settings.js'

test('single clock, bounded stalls, no ticks after hide or restart', () => {
  let now=0, active=0
  const ticks=[], callbacks=[]
  const enable=clock(ms=>ticks.push(ms),()=>now,fn=>{
    assert.equal(++active,1)
    callbacks.push(fn)
    return callbacks.length-1
  },()=>active--)
  for(let i=0;i<100;i++) {
    enable(true)
    enable(true)
    now+=5000
    callbacks[i]()
    enable(false)
    enable(false)
    now+=10
    callbacks[i]()
  }
  assert.equal(active,0)
  assert.deepEqual(ticks,Array(100).fill(150))
})
test('invalid snapshots and storage failures fall back safely', () => {
  for(const raw of ['', 'broken', 'null', '{"version":0,"mode":1}', '{"version":1,"speed":"1","mode":3}']) {
    assert.deepEqual(decode(raw),{version:1, speed:2,mode:0})
  }
  const prefs=preferences({},()=>{})
  prefs.load()
  prefs.save('speed',3)
  assert.equal(prefs.value.speed,3)
})
test('late reads preserve recent touches, and writes are serialized and coalesced', () => {
  let read
  const writes=[]
  const prefs=preferences({get(o){read=o.success},set(o){writes.push(o)}},()=>{})
  prefs.load()
  prefs.save('mode',1)
  read('{"version":1,"speed":3,"mode":0}')
  prefs.save('mode',2)
  assert.equal(writes.length,1)
  writes[0].success()
  assert.deepEqual(decode(writes[1].value),{version:1,speed:3,mode:2})
})
