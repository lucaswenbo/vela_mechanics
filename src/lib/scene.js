import { rad, tourbillon, alpha } from './kinematics.js'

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
export const create = [gears,watch,stirling]
export const layout = [mesh,oscillate,exchange]

export function hit(list, x, y) {
  for (let i=list.length-1;i>=0;i--) {
    const p=list[i], dx=x-p.x, dy=y-p.y, a=p.angle*rad
    const u=dx*Math.cos(a)+dy*Math.sin(a), v=dy*Math.cos(a)-dx*Math.sin(a)
    const r=Math.sqrt(dx*dx+dy*dy)
    if (p.name==='dial') continue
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
function oscillate(list,s,split) {
  tourbillon(s.phase,s)
  const x=split ? -86 : 0
  place(list[0],x,0,0)
  place(list[1],x,0,s.frame)
  place(list[2],split ? 65 : 0,split ? 75 : 0,s.frame)
  place(list[3],split ? 95 : 0,split ? -46 : 0,s.balance)
  place(list[4],split ? 150 : 87*Math.sin(s.frame*rad),split ? 58 : -87*Math.cos(s.frame*rad),s.escape)
  return '框架 ' + Math.floor(s.frame) + '°   ·   摆角 ' + Math.round(s.swing) + '°'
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

function exchange(list,s,split) {
  const heating=alpha(s.phase,s.hot,s.cold)>0
  place(list[4],0,-106,heating?180:0)
  for(let i=0;i<2;i++) {
    const d=i*2-1
    place(list[2+i],d*(split?128:64),-37,0)
    place(list[5+i],d*(split?144:64),split?65:54,s.phase-90*i)
    linkage(list[7+i],list[9+i],i?s.cold:s.hot,d*(split?48:64),54)
  }
  return heating ? '热端  ←  气体转移  ←  冷端' : '热端  →  气体转移  →  冷端'
}
