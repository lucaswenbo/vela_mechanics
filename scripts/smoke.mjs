// Exercise the toolkit output, including its module wrapper, without a DOM.
import assert from 'node:assert/strict'
import fs from 'node:fs'

const source = fs.readFileSync('build/pages/Museum/index.js')
const { default: load } = await import('data:text/javascript;base64,'+source.toString('base64'))
let snapshot = '', active = null
const host = {
  setInterval(fn) { assert.equal(active,null); active=fn; return 0 },
  clearInterval() { active=null },
  $app_require$(name) {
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
const page=launch()
for(let i=0;i<80;i++) {
  page.openModel(i%4)
  assert.ok(active)
  page.$app.$def.background=true
  page.$app.$def.refreshClock()
  assert.equal(active,null)
  page.$app.$def.background=false
  page.$app.$def.refreshClock()
  assert.ok(active)
  page.onHide()
  assert.equal(active,null)
  page.onShow()
  page.step()
  assert.equal(active,null)
  const pose=JSON.stringify(page.layers)
  page.explode()
  assert.notEqual(JSON.stringify(page.layers),pose)
  page.explode()
  assert.equal(JSON.stringify(page.layers),pose)
  page.toggle()
  page.explain()
  assert.equal(active,null)
  page.onBackPress()
  assert.ok(active)
  page.onBackPress()
  assert.equal(active,null)
}
page.openModel(0)
page.speedUp()
page.changeMode()
page.onDestroy()
assert.equal(active,null)
const restored=launch()
assert.equal(restored.speed,'2x')
assert.equal(restored.fixed,'固 太阳轮')
restored.openModel(0)
restored.toggle()
restored.explode()
function checkDrive(names) {
  assert.equal(active,null)
  const paths = [1,2,6].map(i=>restored.layers[i].src)
  assert.deepEqual(paths,names.map(n=>'/art/'+n+'.png'))
  for(const path of [...paths,restored.cover]) assert.ok(fs.existsSync('src'+path))
}
checkDrive(['ring-input','sun-fixed','carrier'])
restored.changeMode()
checkDrive(['ring-output','sun','carrier-fixed'])
restored.changeMode()
checkDrive(['ring','sun','carrier'])
restored.onDestroy()
console.log('Compiled page smoke test passed')
