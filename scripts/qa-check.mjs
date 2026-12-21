import fs from 'node:fs'
const fail=[]
const i18n=JSON.parse(fs.readFileSync('src/data/i18n.json','utf8'))
const en=Object.keys(i18n.en), ar=Object.keys(i18n.ar)
if(en.length!==ar.length||en.some(k=>!(k in i18n.ar))) fail.push(`i18n parity ${en.length}/${ar.length}`)
const files=['index.html','src/App.tsx','src/index.css','src/data/i18n.json']
const all=files.map(f=>fs.readFileSync(f,'utf8')).join('\n')
for(const bad of ['—','#C9A45C','Down to the last detail','instagram.com/nedlsalah','After Effects','Premiere Pro']) if(all.includes(bad)) fail.push(`forbidden: ${bad}`)
const sm=fs.readFileSync('public/sitemap.xml','utf8')
const urls=[...sm.matchAll(/<loc>https:\/\/nedlsalah\.github\.io\/Web-v1\/([^<]*)<\/loc>/g)].map(m=>m[1])
for(const u of urls){const f=u===''?'index.html':`public/${u}index.html`; if(!fs.existsSync(f)) fail.push(`sitemap missing file ${f}`)}
console.log(`QA: i18n ${en.length}/${ar.length}, sitemap ${urls.length} urls`)
if(fail.length){console.error(fail.join('\n'));process.exit(1)}
console.log('QA passed')
