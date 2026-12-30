import test from 'node:test'
import assert from 'node:assert/strict'
import { advance, initial } from '../src/lib/kinematics.js'
import { create, layout, hit } from '../src/lib/scene.js'

const near = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a+' vs '+b)
test('all three drives and fixed members', () => {
  for(const [mode,sun,ring,carrier] of [[0,88,0,24],[1,0,88,64],[2,88,-33,0]]) {
    const s=initial()
    advance(s,0,mode,88)
    near(s.sun,sun)
    near(s.ring,ring)
    near(s.carrier,carrier)
    near(18*(sun-carrier),-15*(s.planet-carrier))
  }
})
test('both meshes stay half a pitch apart through switching and wraparound', () => {
  const s=initial(), list=create[0]()
  for(let k=0;k<12000;k++) {
    advance(s,0,k%3,7.34)
    layout[0](list,s,false)
    for (let i=0;i<3;i++) {
      const a=s.carrier+i*120
      const planet=list[3+i]
      near(Math.hypot(planet.x,planet.y),66)
      const sun=(a-list[2].angle)*18
      const self=(a-planet.angle)*15
      const ring=(a-list[1].angle)*48
      near(Math.cos((sun+self+180*15)*Math.PI/180),-1)
      near(Math.cos((ring-self)*Math.PI/180),-1)
    }
  }
})
test('exploded hit regions follow the parts and reassembly is exact', () => {
  const s=initial(), list=create[0]()
  layout[0](list,s,false)
  const snapshot=JSON.stringify(list)
  layout[0](list,s,true)
  assert.equal(hit(list,98,80),'sun')
  assert.equal(hit(list,108,-40),'carrier')
  assert.equal(hit(list,-82,-107),'ring')
  assert.equal(hit(list,-16,0),'planet')
  layout[0](list,s,false)
  assert.equal(JSON.stringify(list),snapshot)
})
