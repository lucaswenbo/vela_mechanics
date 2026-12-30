import test from 'node:test'
import assert from 'node:assert/strict'
import { alpha, slider } from '../src/lib/kinematics.js'

test('slider-crank lengths and alpha quarter-turn lead', () => {
  const h={}, c={}, reference={}
  for(let a=0;a<720;a++) {
    const flow=alpha(a,h,c)
    slider(a-90,27,91,reference)
    assert.deepEqual(c,reference)
    for(const p of [h,c]) {
      assert.ok(Math.abs(Math.hypot(p.x,p.y-p.pin)-91)<1e-8)
      assert.ok(Math.abs(Math.hypot(p.x,p.y)-27)<1e-8)
    }
    if (a===0) assert.ok(h.pin===-118 && flow>0)
    if (a===90) assert.equal(c.pin,-118)
    if (a===180) assert.ok(h.pin===-64 && flow<0)
  }
})
