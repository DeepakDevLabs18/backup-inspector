function compare(a,b){
 const missing=[],added=[],changed=[]
 let same=0
 for(const [k,v] of a){
  if(!b.has(k))missing.push(k)
  else if(b.get(k)!==v)changed.push(k)
  else same++
 }
 for(const k of b.keys())if(!a.has(k))added.push(k)
 return {missing,added,changed,same}
}
async function manifest(files){
 const map=new Map()
 for(const f of files){
  const path=(f.webkitRelativePath||'').split('/').slice(1).join('/')||f.name
  const digest=await crypto.subtle.digest('SHA-256',await f.arrayBuffer())
  map.set(path,Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''))
 }
 return map
}
const tool={
 sample:'{\n  "original": {"a.txt":"aa","b.txt":"bb","c.txt":"cc"},\n  "backup": {"b.txt":"bb","c.txt":"dd","d.txt":"ee"}\n}',
 async run(text,files,other){
  if(files.length||other.length){
   if(!files.length||!other.length)throw Error('Select two non-empty folders.')
   if(!globalThis.crypto?.subtle)throw Error('Open over HTTPS or localhost for folder comparison.')
   return compare(await manifest(files),await manifest(other))
  }
  const {original,backup}=JSON.parse(text)
  for(const m of [original,backup])if(!m||typeof m!=='object'||Array.isArray(m)||Object.values(m).some(v=>typeof v!=='string'))throw Error('Use two path-to-digest objects as shown in the example.')
  return compare(new Map(Object.entries(original)),new Map(Object.entries(backup)))
 }
}
