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
const makeRing = (metal,edge) => path('M-112 0a112 112 0 1 0 224 0a112 112 0 1 0 -224 0Z'+teeth(48,true),metal,edge,.8)+
  circle(109,'none',ink,2)+circle(103,'none',ink)+repeat(12,i=>circle(2,i===0?gold:ink,'none',0,106,0))
const makeCarrier = (metal,edge) => repeat(3,()=>path('M0 -8L66 -5Q76 0 66 5L0 8Z',metal,edge)+
  rect(12,-2,46,4,2,dark)+circle(11,metal,edge,1,66)+group('translate(66 0)',pivot(8)))+circle(14,metal,edge)+pivot(10)
const sun = wheel(18,brass,gold), planet = wheel(15,alloy,steel)
const dial = repeat(60,i=>rect(-1,-122,2,i%5?3:7,1,i%5?'#40505c':gold))
const ring = makeRing(alloy,steel), carrier = makeCarrier(aqua,blue)
const driveRing = makeRing(brass,gold), drivenRing = makeRing(aqua,blue)
const fixedSun = wheel(18,alloy,steel), fixedCarrier = makeCarrier(alloy,steel)
const train = (rim,center,arms) => group('rotate(3.75)',rim)+center+
  repeat(3,()=>group('translate(66 0)',planet))+arms
save('ring',226,226,ring)
save('ring-input',226,226,driveRing)
save('ring-output',226,226,drivenRing)
save('sun',82,82,sun)
save('sun-fixed',82,82,fixedSun)
save('planet',70,70,planet)
save('carrier',162,162,carrier)
save('carrier-fixed',162,162,fixedCarrier)
save('dial',246,246,dial)
save('icon',240,240,circle(120,ink)+train(ring,sun,carrier),.8)
save('model0',240,240,train(ring,sun,carrier),.4)
save('fixed-sun',240,240,train(driveRing,fixedSun,carrier),.4)
save('fixed-carrier',240,240,train(drivenRing,sun,fixedCarrier),.4)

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

// Two parallel crank throws linked 1:1. Shared parts for both cutaways.
const red='#ff8756'
const piston=(w)=>rect(-w/2,-13,w,27,4,alloy,steel)+rect(-w/2,-10,w,3,0,ink)+
  rect(-w/2,-5,w,2,0,ink)+circle(7,dark,steel)+pivot(6)
const rod=(l)=>path('M-4 '+(-l/2)+'L-6 '+l/2+'H6L4 '+(-l/2)+'Z',alloy,steel)+
  rect(-2,-l/2+8,4,l-16,2,dark)+group('translate(0 '+(-l/2)+')',pivot(7))+
  group('translate(0 '+l/2+')',pivot(10))
const flywheel=circle(49,'none',brass,10)+circle(44,'none',gold)+circle(54,'none',gold)+
  repeat(6,()=>path('M-6 0L-4 -47L4 -47L6 0Z',brass,gold))+
  rect(-9,-33,18,36,7,aqua,blue)+pivot(12)+circle(6,ink,steel,1,0,-27)+circle(3,ink,'none',0,0,-49)
const cylinder=(color,fill)=>rect(-31,-54,62,108,5,fill,color,2)+
  repeat(2,()=>rect(-34,-54,8,108,2,alloy,steel))+
  [0,1,2,3,4].map(i=>rect(-39,-49+i*11,78,4,2,color)).join('')+
  rect(-25,-52,50,104,1,fill)+rect(-5,-57,10,9,0,fill)
const pipe=path('M-64 9V-5H64V9','none',alloy,16)+path('M-64 9V-5H64V9','none',dark,9)
const belt=rect(-112,-48,224,96,48,'none','#486477',4)
const hot=cylinder(red,'#652e23'), cold=cylinder(blue,'#154859')
const arrow=path('M-14 -2H3V-6L14 0L3 6V2H-14Z',gold)
save('hot',82,116,hot)
save('cold',82,116,cold)
save('pipe',148,36,pipe)
save('flow',30,16,arrow)
save('belt',232,106,belt)
save('fly',112,112,flywheel)
save('piston',50,30,piston(48))
save('rod',22,114,rod(91))
const alpha=group('translate(0 -101)',pipe)+group('translate(0 54)',belt)+
  [-1,1].map(d=>group('translate('+64*d+' 0)',group('translate(0 -37)',d<0?hot:cold)+
  group('translate(0 54)',flywheel)+group('translate(0 -18)',rod(91))+
  group('translate(0 '+(d<0?-64:-24)+')',piston(48)))).join('')
save('model2',240,240,alpha,.4)

// Four-stroke section. Chamber roof y=-95, wrist pin y=-66 at TDC.
const barrel=rect(-51,-56,102,112,5,dark,steel,2)+
  [-1,1].map(d=>group('scale('+d+' 1)',rect(44,-56,10,116,2,alloy,steel)+
    rect(12,-60,23,11,1,ink)+rect(39,-60,32,6,2,alloy)+
    [0,1,2,3,4,5].map(i=>rect(52,-40+i*14,10,6,2,alloy)).join(''))).join('')+
  rect(-44,-50,88,110,0,ink)
const valve=c=>rect(-3,-14,6,26,1,alloy,steel)+path('M-3 6L-14 11V14H14V11L3 6Z',c,steel)
const crank= circle(50,'none',alloy,6)+circle(55,'none',steel)+
  path('M-11 0L-39 28Q0 68 39 28L11 0Z',brass,gold)+
  rect(-12,-43,24,52,11,brass,gold)+circle(6,ink,steel,1,0,-32)+pivot(12)
const bolt=path('M0 -11L-7 1L-1 1L-3 10L7 -3H2L6 -11Z','#fff4a2',red)
save('block',146,122,barrel)
save('inlet',32,30,valve(blue))
save('outlet',32,30,valve(red))
save('crank',114,114,crank)
save('bigpiston',90,30,piston(86))
save('spark',18,24,bolt)
save('plug',16,28,rect(-4,-12,8,24,1,steel)+rect(-7,-5,14,8,1,brass)+rect(-2,10,4,4,1,gold))
const gases=['#236879','#50618b','#e26d36','#804a43']
gases.forEach((color,i)=>save('gas'+i,86,86,rect(-43,-43,86,86,0,color)))
save('model3',240,240,group('translate(0 -45)',barrel)+rect(-43,-95,86,48,0,gases[2])+
  group('translate(-24 -109)',valve(blue))+group('translate(24 -109)',valve(red))+
  group('translate(0 57)',crank)+group('translate(0 7) rotate(-16)',rod(91))+
  group('translate(0 -34)',piston(86))+group('translate(0 -82)',bolt),.4)
