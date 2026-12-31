import test from 'node:test'
import assert from 'node:assert/strict'
import { create, layout, hit } from '../src/lib/scene.js'
import { initial, advance } from '../src/lib/kinematics.js'
import { models, parts } from '../src/lib/catalog.js'

test('all parts have accessible descriptions on the exploded stage', () => {
  const found=new Set()
  assert.equal(create.length,models.length)
  for(let i=0;i<models.length;i++) {
    const scene=create[i](), state=initial()
    layout[i](scene,state,true)
    for(let x=-195;x<195;x+=4) for(let y=-120;y<122;y+=4) {
      const part=hit(scene,x,y)
      if (part) found.add(part)
    }
    assert.equal(hit(scene,300,0),'')
  }
  assert.deepEqual([...found].sort(),Object.keys(parts).sort())
})

test('one simulated hour per model, stable layer count and reversible separation', () => {
  for(let i=0;i<models.length;i++) {
    const scene=create[i](), state=initial(), original=scene.slice()
    for(let frame=0;frame<45000;frame++) {
      advance(state,i,frame%3,4.8)
      layout[i](scene,state,false)
      if(frame%500!==0) continue
      const before=JSON.stringify(scene)
      layout[i](scene,state,true)
      for(const p of scene) {
        assert.ok(Number.isFinite(p.angle) && Math.abs(p.angle)<=720)
        assert.ok(Math.abs(p.x)<=210 && Math.abs(p.y)<=123)
      }
      layout[i](scene,state,false)
      assert.equal(JSON.stringify(scene),before)
    }
    assert.equal(scene.length,original.length)
    original.forEach((p,j)=>assert.equal(scene[j],p))
  }
})
