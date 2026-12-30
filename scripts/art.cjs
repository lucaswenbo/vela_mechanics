// Build-time drafting only. The watch loads small local PNGs.
const { Resvg } = require('@resvg/resvg-js')
const fs = require('node:fs')
fs.mkdirSync('src/art', { recursive: true })
const ink = '#080e14', dark = '#14232e', gold = '#ffc268', blue = '#77dcda', steel = '#b6ccda'
const brass = 'url(#brass)', alloy = 'url(#alloy)', aqua = 'url(#aqua)'
function gradient(id, a, b, c) {
  return '<linearGradient id="'+id+'" x2="0.65" y2="1"><stop stop-color="'+a+'"/><stop offset=".48" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>'
}
const defs = gradient('brass','#fff1bc','#e7a550','#98542d') +
  gradient('alloy','#e4f6ff','#7895ab','#394854') + gradient('aqua','#b6ffef','#45acb9','#236172')
function save(name,w,h,body,scale=1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w*scale}" height="${h*scale}" viewBox="${-w/2} ${-h/2} ${w} ${h}"><defs>${defs}</defs>${body}</svg>`
  fs.writeFileSync('src/art/'+name+'.png',new Resvg(svg).render().asPng())
}
const paint = (f,s,t) => `fill="${f}" stroke="${s}" stroke-width="${t}"`
const circle = (r,f='none',s='none',t=1,x=0,y=0) => `<circle cx="${x}" cy="${y}" r="${r}" ${paint(f,s,t)}/>`
const rect = (x,y,w,h,r,f,s='none',t=1) => `<rect x="${x}" y="${y}" rx="${r}" width="${w}" height="${h}" ${paint(f,s,t)}/>`
const path = (d,f,s='none',t=1) => `<path d="${d}" fill-rule="evenodd" ${paint(f,s,t)}/>`
const group = (tr,body) => `<g transform="${tr}">${body}</g>`
const repeat = (n,fn) => Array.from({length:n},(_,i)=>group('rotate('+360*i/n+')',fn(i))).join('')
const pivot = (r=9) => circle(r,ink,steel,1)+circle(r*.67,alloy)+rect(-r*.48,-1,r*.96,2,1,ink)
function teeth(n,inside) {
  const pts=[]
  // Module 4, pitch-line tooth thickness half the circular pitch.
  for(let k=0;k<n;k++) for(const d of [-.37,-.13,.13,.37]) {
    const a = (k+d)*2*Math.PI/n
    const r = 2*n + (Math.abs(d)<.2 ? 4 : -4.8)*(inside?-1:1)
    pts.push(r*Math.cos(a)+','+r*Math.sin(a))
  }
  return 'M'+pts.join('L')+'Z'
}
function wheel(n,metal,edge) {
  const r = n*2
  return path(teeth(n,false),metal,edge,.8)+circle(r-7,dark,ink,1.6)+circle(r-10,'none',edge,.8)+
    repeat(6,()=>rect(-3,-r+6,6,r-5,2,metal))+circle(13,metal,ink)+pivot()+
    circle(2.6,ink,'none',0,r-3,0)
}
const ring = path('M-112 0a112 112 0 1 0 224 0a112 112 0 1 0 -224 0Z'+teeth(48,true),alloy,steel,.8)+
  circle(109,'none',ink,2)+circle(103,'none',ink)+repeat(12,i=>circle(2,i===0?gold:ink,'none',0,106,0))
const carrier = repeat(3,()=>path('M0 -8L66 -5Q76 0 66 5L0 8Z',aqua,blue)+
  rect(12,-2,46,4,2,dark)+circle(11,aqua,blue,1,66)+group('translate(66 0)',pivot(8)))+circle(14,aqua,blue)+pivot(10)
const sun = wheel(18,brass,gold), planet = wheel(15,alloy,steel)
const dial = repeat(60,i=>rect(-1,-122,2,i%5?3:7,1,i%5?'#40505c':gold))
const train = group('rotate(3.75)',ring)+sun+repeat(3,()=>group('translate(66 0)',planet))+carrier
save('ring',226,226,ring)
save('sun',82,82,sun)
save('planet',70,70,planet)
save('carrier',162,162,carrier)
save('dial',246,246,dial)
save('icon',240,240,circle(120,ink)+train,.8)
save('model0',240,240,train,.4)

// Open tourbillon cage, poising weights, eight-tooth teaching escapement.
const ruby = circle(10,brass,ink)+circle(6,'#a72a49','#ffd1aa')+circle(2,'#ffe4ce','none',0,-2,-2)
const cage = circle(102,'none',alloy,12)+circle(109,'none',steel)+circle(96,'none',steel)+
  repeat(3,()=>path('M-12 0L-8 -99L8 -99L12 0Z',alloy,steel)+rect(-3,-91,6,69,3,ink)+
  group('translate(0 -102)',pivot(7)))+
  path('M-32 90Q0 101 32 90L26 73Q0 83 -26 73Z',brass,gold)+
  circle(20,dark,steel,2)+circle(5,gold,ink,1,0,101)
const balance = circle(62,'none',brass,10)+circle(68,'none',gold)+circle(56,'none',gold)+
  repeat(12,i=>group('translate(62 0)',i%3===0?pivot(6):circle(3,ink,gold)))+
  repeat(3,()=>path('M0 -8L59 -4L59 4L0 8Z',brass,gold))+ruby+circle(4,blue,ink,1,42,0)
let coil=''
for(let i=0;i<250;i++){
  const a=i/8,r=10+i*.14
  coil+=(i?'L':'M')+r*Math.cos(a)+','+r*Math.sin(a)
}
const spring=path(coil,'none',blue,1.7)
const escape=repeat(8,()=>path('M-2 0L-3 -16L5 -19L2 -15L2 0Z',brass,gold,.6))+pivot(7)
save('cage',222,222,cage)
save('balance',140,140,balance)
save('spring',94,94,spring)
save('escape',42,42,escape)
save('model1',240,240,cage+spring+balance+group('translate(0 -87)',escape),.4)
