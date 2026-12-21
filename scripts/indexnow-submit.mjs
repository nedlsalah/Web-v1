// Submit all sitemap URLs to IndexNow (Bing/Yandex). Run AFTER deploy + key file live.
// Usage: node scripts/indexnow-submit.mjs [--dry-run] [--check-key]
import fs from 'node:fs'
const KEY = "f3b5e0ce8adb4d1d8402ba53038d9bb2"
const HOST = "nedlsalah.github.io"
const BASE = `https://${HOST}/Web-v1`
const dryRun = process.argv.includes('--dry-run')
const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
if (!urlList.length) { console.error('No URLs in sitemap'); process.exit(1) }
if (process.argv.includes('--check-key') || !dryRun) {
  const keyRes = await fetch(`${BASE}/${KEY}.txt`)
  const keyText = (await keyRes.text()).trim()
  if (!keyRes.ok || keyText !== KEY) { console.error(`Key file not live yet: ${keyRes.status}`); process.exit(1) }
  console.log('IndexNow key file live')
}
if (dryRun) { console.log(`IndexNow dry-run: ${urlList.length} urls ready`); urlList.forEach(u => console.log(u)); process.exit(0) }
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
})
console.log("IndexNow", res.status, urlList.length, "urls")
if (![200, 202].includes(res.status)) process.exit(1)
