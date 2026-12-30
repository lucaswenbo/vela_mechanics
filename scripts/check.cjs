const { ESLint } = require('eslint')
const fs = require('node:fs')
async function check() {
  const lint = new ESLint()
  for (const file of ['src/app.ux','src/pages/Museum/index.ux']) {
    const source = fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0]
    const results = await lint.lintText(source, {filePath:file+'.js'})
    if (results.some(r => r.errorCount)) throw Error((await lint.loadFormatter()).format(results))
  }
}
check()
