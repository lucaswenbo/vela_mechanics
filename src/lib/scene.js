import { rad, tourbillon, alpha, cycle } from './kinematics.js'

// One fixed list per model. Coordinates are relative to the stage centre.
export function layer(name, w, h, x, y, angle, part) {
  return { name, src: '/art/' + name + '.png', w, h, x, y, angle, part: part || name }
}
export function place(p, x, y, angle) {
  p.x = x
  p.y = y
  p.angle = angle
}
function gears() {
  return [layer('dial',246,246,0,0,0), layer('ring',226,226,0,0,0),
    layer('sun',82,82,0,0,0),
    layer('planet',70,70,0,0,0),layer('planet',70,70,0,0,0),layer('planet',70,70,0,0,0),layer('carrier',162,162,0,0,0)]
}
// Swap only the materials. Part identities and all four angles stay intact.
const driveArt = [
  ['ring','sun','carrier','model0'],
  ['ring-input','sun-fixed','carrier','fixed-sun'],
  ['ring-output','sun','carrier-fixed','fixed-carrier']
]
export function colorDrive(list, mode) {
  const names=driveArt[mode]
  list[1].src='/art/'+names[0]+'.png'
  list[2].src='/art/'+names[1]+'.png'
  list[6].src='/art/'+names[2]+'.png'
  return '/art/'+names[3]+'.png'
}

function mesh(list, s, split) {
  place(list[0], split ? -82 : 0, 0, 0)
  place(list[1], split ? -82 : 0, 0, s.ring + 180/48)
  place(list[6], split ? 108 : 0, split ? -40 : 0, s.carrier)
  place(list[2], split ? 98 : 0, split ? 80 : 0, s.sun)
  for (let i=0; i<3; i++) {
    const theta = (s.carrier + i*120)*rad
    place(list[3+i], 66*Math.cos(theta) - (split ? 82 : 0), 66*Math.sin(theta), s.planet)
  }
}
export const create = [gears,watch,stirling,fourStroke]
export const layout = [mesh,oscillate,exchange,combustion]

export function hit(list, x, y) {
  for (let i=list.length-1;i>=0;i--) {
    const p=list[i], dx=x-p.x, dy=y-p.y, a=p.angle*rad
    const u=dx*Math.cos(a)+dy*Math.sin(a), v=dy*Math.cos(a)-dx*Math.sin(a)
    const r=Math.sqrt(dx*dx+dy*dy)
    if (p.hidden || p.name==='dial') continue
    if (p.w!==p.h) {
      if (Math.abs(u)<=p.w/2+3 && Math.abs(v)<=p.h/2+3) {
        if (p.name!=='belt' || Math.abs(v)>39) return p.part
      }
      continue
    }
    if (p.name==='balance' && !p.x && r>14 && r<49 && Math.cos(3*Math.atan2(v,u))<0.7) continue
    if (p.name==='ring') {
      if (r>=94 && r<=119) return p.part
    } else if (p.name==='carrier') {
      if (p.x && r<22) return p.part
      if (r>15 && r<(p.x ? 81 : 55) && Math.cos(3*Math.atan2(v,u))>Math.cos(36/r)) return p.part
    } else if (r<=p.w/2) return p.part
  }
  return ''
}

function watch() {
  return [layer('dial',246,246,0,0,0),layer('cage',222,222,0,0,0),
    layer('spring',94,94,0,0,0),layer('balance',140,140,0,0,0),layer('escape',42,42,0,0,0)]
}
function oscillate(list,s,split,pill) {
  tourbillon(s.phase,s)
  const x=split ? -86 : 0
  place(list[0],x,0,0)
  place(list[1],x,0,s.frame)
  place(list[2],split ? 65 : 0,split ? 75 : 0,s.frame)
  place(list[3],split ? 95 : 0,split ? -46 : 0,s.balance)
  place(list[4],split ? 150 : 87*Math.sin(s.frame*rad),split ? 58 : -87*Math.cos(s.frame*rad),s.escape)
  return '框架 ' + Math.floor(s.frame) + (pill ? '°\n摆角 ' : '°   ·   摆角 ') + Math.round(s.swing) + '°'
}

function stirling() {
  return [layer('belt',232,106,0,54,0),layer('pipe',148,36,0,-101,0),
    layer('hot',82,116,-64,-37,0),layer('cold',82,116,64,-37,0),
    layer('flow',30,16,0,-106,0,'pipe'),
    layer('fly',112,112,-64,54,0),layer('fly',112,112,64,54,0),
    layer('rod',22,114,0,0,0),layer('rod',22,114,0,0,0),
    layer('piston',50,30,0,0,0),layer('piston',50,30,0,0,0)]
}

function linkage(rod,piston,crank,x,y) {
  place(rod,x+crank.x/2,y+(crank.pin+crank.y)/2,crank.tilt)
  place(piston,x,y+crank.pin,0)
}

function exchange(list,s,split,pill) {
  const heating=alpha(s.phase,s.hot,s.cold)>0
  place(list[4],0,-106,heating?180:0)
  for(let i=0;i<2;i++) {
    const d=i*2-1
    place(list[2+i],d*(split?128:64),-37,0)
    place(list[5+i],d*(split?144:64),split?65:54,s.phase-90*i)
    linkage(list[7+i],list[9+i],i?s.cold:s.hot,d*(split?48:64),54)
  }
  if (pill) return heating ? '气体转移\n热端 ← 冷端' : '气体转移\n热端 → 冷端'
  return heating ? '热端  ←  气体转移  ←  冷端' : '热端  →  气体转移  →  冷端'
}

const strokes=['进气','压缩','做功','排气']
function fourStroke() {
  return [layer('block',146,122,0,-45,0),layer('gas0',86,16,0,0,0,'block'),
    layer('crank',114,114,0,57,0),layer('rod',22,114,0,0,0),
    layer('bigpiston',90,30,0,0,0),layer('inlet',32,30,-24,-109,0),
    layer('outlet',32,30,24,-109,0),layer('plug',16,28,0,-103,0),
    layer('spark',18,24,0,-87,0,'plug')]
}
function combustion(list,s,split,pill) {
  const c=s.hot
  cycle(s.phase,c)
  const head=split?117:0, body=split?-113:0
  place(list[0],body,-45,0)
  const gas=list[1]
  gas.h=Math.round(95+57+c.pin-13)
  gas.src='/art/gas'+c.stroke+'.png'
  place(gas,body,-95+gas.h/2,0)
  place(list[2],head,57,s.phase)
  linkage(list[3],list[4],c,0,57)
  place(list[5],head-(split?45:24),(split?-59:-109)+c.intake,0)
  place(list[6],head+(split?45:24),(split?-59:-109)+c.exhaust,0)
  place(list[7],head,split?-59:-103,0)
  place(list[8],head,split?-36:-87,0)
  list[8].hidden=!c.fire
  return strokes[c.stroke]+' '+Math.floor(s.phase)+(pill ? '°\n进' : '°  ·  进')+(c.intake?'开':'闭')+'  排'+(c.exhaust?'开':'闭')
}
