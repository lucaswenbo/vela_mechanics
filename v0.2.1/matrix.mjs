// Exercise the toolkit output, including its module wrapper, without a DOM.
import assert from 'node:assert/strict'
import fs from 'node:fs'

const source = fs.readFileSync('build/pages/Museum/index.js')
const { default: load } = await import('data:text/javascript;base64,'+source.toString('base64'))
let snapshot = '', active = null
let readScreen = o => o.success({screenWidth:466,screenHeight:466})
const host = {
  setInterval(fn) { assert.equal(active,null); active=fn; return 0 },
  clearInterval() { active=null },
  $app_require$(name) {
    if (name==='@app-module/system.device') return {getInfo(o){readScreen(o)}}
    assert.equal(name,'@app-module/system.storage')
    return {
      get(o) { o.success(snapshot) },
      set(o) { snapshot=o.value; o.success() }
    }
  }
}
globalThis.$app_require$ = host.$app_require$
function launch() {
  const bundle={}, entry={}
  load(host,host,host,bundle)
  bundle.entry(entry)
  const page=Object.assign({},entry.default,entry.default.private)
  page.$app = { $def:{} }
  page.onInit()
  page.onShow()
  assert.equal(page.cards.length,4)
  return page
}
const rows=JSON.parse(fs.readFileSync('../checks/matrix.json'))
let n=0
for (const row of rows) for(const sku of row.sku) for(const shape of [undefined,row.profile==='pill'?'pill-shaped':row.profile==='round'?'circle':'rect']){
 snapshot=''
 readScreen=o=>o.success({screenWidth:row.w,screenHeight:row.h,screenShape:shape})
 const ui=launch()
 assert.equal(ui.screen,row.profile)
 for(let i=0;i<4;i++){
 ui.openModel(i)
 assert.ok(active)
 assert.equal(ui.band, ['pill','pro'].includes(row.profile))
 for(let s=0;s<4;s++)ui.speedUp()
 if(i===0)for(let s=0;s<3;s++)ui.changeMode()
 for(let s=0;s<72;s++){
   ui.step();assert.equal(active,null)
   if(s%9===0)ui.explode()
   for(let l of ui.layers){
     assert([l.w,l.h,l.left,l.top,l.turn].every(Number.isFinite))
     assert(fs.existsSync('build'+l.src))
   }
 }
 ui.nextPart();assert.ok(ui.info);ui.onBackPress()
 ui.toggle(); assert.ok(active);ui.onHide();assert.equal(active,null)
 ui.onShow(); assert.ok(active);ui.onBackPress();assert.equal(active,null);n++
 }
 ui.onDestroy()
 console.log(row.id,sku,shape||'dimensions',row.profile,'PASS')
}
console.log(n,'model runs')
