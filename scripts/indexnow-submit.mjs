// Submit all sitemap URLs to IndexNow (Bing/Yandex). Run AFTER the key file is live.
const KEY = "f3b5e0ce8adb4d1d8402ba53038d9bb2"
const HOST = "nedlsalah.github.io"
const sitemap = await (await fetch("https://nedlsalah.github.io/Web-v1/sitemap.xml")).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://nedlsalah.github.io/Web-v1/${KEY}.txt`, urlList }),
})
console.log("IndexNow", res.status, urlList.length, "urls")
