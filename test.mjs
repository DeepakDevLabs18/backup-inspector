import assert from 'node:assert/strict'
import fs from 'node:fs'
function load(name){
 const source=fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')
 return Function(source+';return tool')()
}
async function sample(name){
 const t=load(name)
 return t.run(t.sample,[],[])
}
const backup=await sample('backup-inspector')
assert.deepEqual(backup,{missing:['a.txt'],added:['d.txt'],changed:['c.txt'],same:1})
const diff=await load('backup-inspector').run('',[new File(['abc'],'file')],[new File(['abd'],'file')])
assert.deepEqual(diff.changed,['file'])
console.log('backup-inspector tests passed')
