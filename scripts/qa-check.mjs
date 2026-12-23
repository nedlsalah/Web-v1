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

const pageFiles=[]
for(const u of urls){ if(u) pageFiles.push(`public/${u}index.html`) }
for(const f of pageFiles){
 const html=fs.readFileSync(f,'utf8')
 for(const need of ['rel="canonical"','hreflang="en"','hreflang="ar"','application/ld+json','FAQPage']) if(!html.includes(need)) fail.push(`${f} missing ${need}`)
 const faqCount=(html.match(/"@type":"Question"/g)||[]).length
 if(faqCount!==8) fail.push(`${f} FAQ schema ${faqCount}/8`)
 const internal=(html.match(/href="\/Web-v1\//g)||[]).length
 if(internal<12) fail.push(`${f} internal links ${internal}`)
 if(html.includes('—')) fail.push(`${f} em dash`)
}
const robots=fs.readFileSync('public/robots.txt','utf8')
if(!robots.includes('Sitemap: https://nedlsalah.github.io/Web-v1/sitemap.xml')) fail.push('robots sitemap missing')
console.log(`QA pages: ${pageFiles.length} static, FAQ schema 8 each, internal links checked`)
// Bing / llms / robots / social preview checks (appended; runs after pass log above is fine, failures still exit 1 below)

const llms=fs.readFileSync('public/llms.txt','utf8')
for(const u of urls){ if(u && !llms.includes('https://nedlsalah.github.io/Web-v1/'+u)) fail.push(`llms.txt missing ${u}`) }
if(llms.includes('—')) fail.push('llms.txt em dash')
for(const bot of ['Bingbot','GPTBot','ClaudeBot','PerplexityBot','Google-Extended']) if(!robots.includes(bot)) fail.push(`robots missing ${bot}`)
const workflow=fs.readFileSync('.github/workflows/deploy.yml','utf8')
if(!workflow.includes('generate-og-images.py')) fail.push('deploy workflow does not generate og images')
for(const img of ['public/img/og-cover.png','public/img/og-cover-ar.png']){
  if(!fs.existsSync(img)) console.log(`note: ${img} generated in CI deploy`)
  else { const b=fs.readFileSync(img); const w=b.readUInt32BE(16), h=b.readUInt32BE(20); if(w!==1200||h!==630) fail.push(`${img} ${w}x${h}`) }
}
for(const f of pageFiles){
  const html=fs.readFileSync(f,'utf8')
  const ar=f.startsWith('public/ar/')
  for(const need of ['og:image"','og:image:width" content="1200"','twitter:card" content="summary_large_image"','twitter:image:alt"']) if(!html.includes(need)) fail.push(`${f} social missing ${need}`)
  if(ar && !html.includes('og-cover-ar.png')) fail.push(`${f} AR og image not Arabic`)
  if(!ar && html.includes('og-cover-ar.png')) fail.push(`${f} EN page uses Arabic og image`)
}
const keyFiles=fs.readdirSync('public').filter(f=>/^[a-f0-9]{32}\.txt$/.test(f))
if(keyFiles.length!==1) fail.push(`indexnow key files ${keyFiles.length}`)
else if(fs.readFileSync('public/'+keyFiles[0],'utf8').trim()!==keyFiles[0].replace('.txt','')) fail.push('indexnow key content mismatch')
console.log(`QA discovery: llms ${urls.length} urls, robots AI bots, og 1200x630 EN+AR, indexnow key ok`)
const nf=fs.readFileSync('public/404.html','utf8')
for(const bad of ['js/i18n.js','js/site.js','css/styles.css','Down to the last detail','—']) if(nf.includes(bad)) fail.push(`404 legacy/forbidden ${bad}`)
for(const need of ['/Web-v1/','/Web-v1/#/work','/Web-v1/ar/','noindex']) if(!nf.includes(need)) fail.push(`404 missing ${need}`)
const manifest=JSON.parse(fs.readFileSync('public/img/favicon/site.webmanifest','utf8'))
if(manifest.name!=='NEDLSALAH'||manifest.theme_color!=='#0e0d12') fail.push('manifest identity/theme')
for(const icon of manifest.icons){ if(!icon.src.startsWith('/Web-v1/img/favicon/')) fail.push(`manifest icon path ${icon.src}`); if(!fs.existsSync('public'+icon.src.replace('/Web-v1',''))) fail.push(`manifest icon missing ${icon.src}`) }
console.log('QA 404/manifest: lightweight bilingual 404, manifest paths ok')

// Crawler fallback, home FAQ schema and CSP checks
const home=fs.readFileSync('index.html','utf8')
for(const need of ['Content-Security-Policy','<noscript>','/Web-v1/ar/services/paid-advertising/','https://wa.me/971588546363']) if(!home.includes(need)) fail.push(`home missing ${need}`)
const homeFaq=(home.match(/"@type":"Question"/g)||[]).length
if(homeFaq!==8) fail.push(`home FAQ schema ${homeFaq}/8`)
for(const f of pageFiles){ const html=fs.readFileSync(f,'utf8'); if(!html.includes('Content-Security-Policy')) fail.push(`${f} missing CSP`) }
console.log('QA fallback/security: noscript links, home FAQ 8, CSP all pages')

// Static bilingual work pages: real URLs for crawlers/AI, true counts only
if(urls.length!==38) fail.push(`sitemap urls ${urls.length}/38`)
for(const f of ['public/work/index.html','public/work/design/index.html','public/work/photo/index.html','public/work/video/index.html','public/ar/work/index.html','public/ar/work/design/index.html','public/ar/work/photo/index.html','public/ar/work/video/index.html']){
  if(!fs.existsSync(f)){ fail.push(`work page missing ${f}`); continue }
  const html=fs.readFileSync(f,'utf8')
  for(const need of ['CollectionPage','BreadcrumbList','FAQPage','/#/work/']) if(!html.includes(need)) fail.push(`${f} missing ${need}`)
}
for(const need of ['/Web-v1/work/','/Web-v1/ar/work/']) if(!home.includes(need)) fail.push(`home noscript missing ${need}`)
console.log('QA work pages: 8 static EN/AR work URLs, CollectionPage + FAQ schema')
for(const slug of ['beni-mellal','food-social','bonita','social-vol1','flyers','seafood','ns-branding','social-media']) for(const f of [`public/work/design/${slug}/index.html`,`public/ar/work/design/${slug}/index.html`]){ if(!fs.existsSync(f)){fail.push(`project page missing ${f}`);continue} const html=fs.readFileSync(f,'utf8'); for(const need of ['CreativeWork','BreadcrumbList','FAQPage',`/#/work/design/${slug}`]) if(!html.includes(need)) fail.push(`${f} missing ${need}`) }
console.log('QA project pages: 16 static EN/AR design project URLs, CreativeWork + FAQ schema')
// No decorative line pattern anywhere: no floating accent rules above cards,
// no hero hairline, no curved/grid background lines behind sections.
const appCss=fs.readFileSync('src/App.tsx','utf8')+'\n'+fs.readFileSync('src/index.css','utf8')
for(const bad of ['border-t-brand','#hero::after','.work-frame::after','repeating-linear-gradient','repeating-radial-gradient','background-image:url','background-image: url']) if(appCss.includes(bad)) fail.push(`decorative line pattern: ${bad}`)
if(!appCss.includes('body,main,section{background-image:none}')) fail.push('flat section background guard missing')
console.log('QA decorative lines: none in app or section backgrounds')
if(fail.length){console.error(fail.join('\n'));process.exit(1)}
console.log('QA passed')
// 404 + manifest checks (appended after pass log; failures exit below via second guard)
