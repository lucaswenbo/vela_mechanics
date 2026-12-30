import { rad } from './kinematics.js'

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
export const create = [gears]
export const layout = [mesh]

export function hit(list, x, y) {
  for (let i=list.length-1;i>=0;i--) {
    const p=list[i], dx=x-p.x, dy=y-p.y, a=p.angle*rad
    const u=dx*Math.cos(a)+dy*Math.sin(a), v=dy*Math.cos(a)-dx*Math.sin(a)
    const r=Math.sqrt(dx*dx+dy*dy)
    if (p.name==='dial') continue
    if (p.name==='ring') {
      if (r>=94 && r<=119) return p.part
    } else if (p.name==='carrier') {
      if (p.x && r<22) return p.part
      if (r>15 && r<(p.x ? 81 : 55) && Math.cos(3*Math.atan2(v,u))>Math.cos(36/r)) return p.part
    } else if (r<=p.w/2) return p.part
  }
  return ''
}
