import test from 'node:test'
import assert from 'node:assert/strict'
import { profile, stages, pickPart, partNames } from '../src/lib/display.js'
import { create, hit, layout } from '../src/lib/scene.js'
import { initial, advance } from '../src/lib/kinematics.js'
import { parts } from '../src/lib/catalog.js'

test('screen dimensions select the same profile with or without reported band shape', () => {
  for (const [screenWidth,screenHeight,expected] of [
    [192,490,'pill'], [212,520,'pill'], [336,480,'pro'], [432,514,'rect'],
    [466,466,'round'], [480,480,'round']
  ]) {
    assert.equal(profile({screenWidth,screenHeight}),expected)
    assert.equal(profile({screenWidth,screenHeight,screenShape:'rect'}),expected)
  }
  assert.equal(profile({screenShape:'pill-shaped'}),'pill')
  assert.equal(profile({screenShape:'circle'}),'round')
  assert.equal(profile({}),'round')
})

test('scaled and separated parts map back into the same hit regions', () => {
  for (const key of Object.keys(stages)) {
    const stage=stages[key]
    for (const split of [true,false]) {
      const zoom=split?1:stage.zoom
      const list=create[0]()
      layout[0](list,initial(),split)
      for (const [i,offset,part] of [[1,-105,'ring'],[2,0,'sun'],[3,0,'planet']]) {
        const x=210+(list[i].x+offset)*zoom, y=stage.height/2+list[i].y*zoom
        assert.equal(pickPart(hit,list,key,split,x,y),part)
      }
    }
  }
})

test('band parts list covers all unique components and instrument readouts use two lines', () => {
  const all=new Set()
  for (let i=0;i<4;i++) {
    const list=create[i](), state=initial(), names=partNames(list)
    assert.equal(new Set(names).size,names.length)
    for (const name of names) all.add(name)
    for (let a=0;a<720;a+=5) {
      advance(state,i,0,5)
      const status=layout[i](list,state,false,true)
      if (i>0) {
        assert.equal(status.split('\n').length,2)
        for (const line of status.split('\n')) assert.ok(line.length<=10)
      }
    }
  }
  assert.deepEqual([...all].sort(),Object.keys(parts).sort())
})
