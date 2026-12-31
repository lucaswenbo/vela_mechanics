import test from 'node:test'
import assert from 'node:assert/strict'
import { tourbillon } from '../src/lib/kinematics.js'
test('balance swings in the cage frame and the escapement advances at crossings', () => {
  const s={}
  for(let i=0;i<16;i++) {
    tourbillon(45*i+22.5,s)
    assert.equal(s.frame,(45*i+22.5)/2)
    assert.equal(s.balance-s.frame,i%2 ? -105 : 105)
    assert.equal(s.escape-s.frame,i*22.5)
  }
})
