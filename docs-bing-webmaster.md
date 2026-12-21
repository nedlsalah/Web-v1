# Bing Webmaster Tools prep (2026-12-21)

Site: https://nedlsalah.github.io/Web-v1/
Sitemap: https://nedlsalah.github.io/Web-v1/sitemap.xml (22 URLs, EN + AR)
Robots: https://nedlsalah.github.io/Web-v1/robots.txt (allows Bingbot + AI crawlers)
llms.txt: https://nedlsalah.github.io/Web-v1/llms.txt

## Easiest verification (no password sharing)
1. Salah opens https://www.bing.com/webmasters in his own signed-in tab.
2. Choose "Import from Google Search Console" (property already verified there on 2026-12-21), or add the URL-prefix property manually.
3. If Bing gives a meta tag instead (msvalidate.01), paste the code to Milo and it goes in index.html head, then click Verify.
4. Submit sitemap.xml, then check IndexNow / URL submission.

## IndexNow (Bing + Yandex instant indexing)
- Key file is live after publish: https://nedlsalah.github.io/Web-v1/f3b5e0ce8adb4d1d8402ba53038d9bb2.txt
- After publish, run: node scripts/indexnow-submit.mjs
  It POSTs all 22 sitemap URLs to api.indexnow.org. Run only after the key file is live, otherwise IndexNow rejects it.
