// Generates static, indexable EN/AR service pages from src/data/i18n.json.
// Preview build only until approved: pages land in public/ and are copied by Vite.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const i18n = JSON.parse(readFileSync(path.join(root, "src/data/i18n.json"), "utf8"))
const SITE = "https://nedlsalah.github.io/Web-v1"
const WA = "https://wa.me/971588546363"

const services = [
  { n: 1, slug: "social-media-strategy-management", work: "design" },
  { n: 2, slug: "post-graphic-design", work: "design" },
  { n: 3, slug: "motion-graphic-videos", work: "video" },
  { n: 4, slug: "paid-advertising", work: "design" },
  { n: 5, slug: "websites-landing-pages", work: "design" },
  { n: 6, slug: "photography-video", work: "photo" },
]

const designProjects = ["beni-mellal","food-social","bonita","social-vol1","flyers","seafood","ns-branding","social-media"].map((slug,i)=>({slug,n:i+1}))
const workCategories = [
  { slug: "design", count: 8, countKey: "work_count_design", descKey: "work_design_desc" },
  { slug: "photo", count: 35, countKey: "work_count_photo", descKey: "work_photo_desc" },
  { slug: "video", count: 46, countKey: "work_count_video", descKey: "work_video_desc" },
]

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const strip = (s) => String(s).replace(/<[^>]+>/g, "")

const css = `
@font-face{font-family:"Bricolage Grotesque";src:url(/Web-v1/fonts/display.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Geist";src:url(/Web-v1/fonts/body.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"IBM Plex Sans Arabic";src:url(/Web-v1/fonts/arabic-400.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"IBM Plex Sans Arabic";src:url(/Web-v1/fonts/arabic-600.woff2) format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"IBM Plex Sans Arabic";src:url(/Web-v1/fonts/arabic-700.woff2) format("woff2");font-weight:700;font-display:swap}
:root{--background:#0e0d12;--foreground:#f5f3ee;--surface:#15141a;--muted:#acaab4;--border:rgba(245,243,238,.1);--accent:#3cc1da;--brand:#0892b1}
*{box-sizing:border-box}html{background:var(--background)}body{margin:0;background:var(--background);color:var(--foreground);font-family:"Geist",system-ui,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
[dir=rtl] body{font-family:"IBM Plex Sans Arabic","Geist",system-ui,sans-serif}
a{color:inherit}.wrap{max-width:1240px;margin:0 auto;padding:0 20px}
header{border-bottom:1px solid var(--border)}nav{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px}
.logo{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;letter-spacing:.02em;text-decoration:none}.logo span{color:var(--accent)}
.links{display:flex;gap:22px;align-items:center;font-size:14px}.links a{text-decoration:none;color:var(--muted)}.links a:hover{color:var(--foreground)}
main{padding:72px 0 88px}.eyebrow{color:var(--accent);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
h1{font-family:"Bricolage Grotesque","IBM Plex Sans Arabic",sans-serif;font-size:clamp(2.4rem,6vw,4.5rem);line-height:1.05;letter-spacing:-.02em;margin:14px 0 18px;max-width:16ch}
.lead{color:var(--muted);font-size:1.15rem;max-width:62ch;margin:0 0 34px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:34px 0}
.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:22px}
.card h2,.card h3{margin:0 0 8px;font-size:1.05rem}.card p{margin:0;color:var(--muted)}.count{font-family:"Bricolage Grotesque","IBM Plex Sans Arabic",sans-serif;font-size:2.6rem;font-weight:800;line-height:1;color:var(--accent);margin:0 0 12px}
ul{list-style:none;padding:0;margin:0;display:grid;gap:12px}li{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px 20px}
li::before{content:"◆";color:var(--accent);margin-inline-end:10px;font-size:.7em}
.cta{display:flex;flex-wrap:wrap;gap:14px;margin-top:38px}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 26px;border-radius:999px;background:var(--brand);color:#fff;font-weight:700;text-decoration:none}
.btn.ghost{background:transparent;color:var(--accent);border:1px solid var(--brand)}
.section{margin-top:64px}.section h2{font-size:1.8rem}.crumbs{display:flex;flex-wrap:wrap;gap:8px;color:var(--muted);font-size:14px;margin-bottom:28px}.crumbs a{color:var(--accent);text-decoration:none}.faq{margin-top:64px}.faq h2{font-size:1.8rem}.faq details{border-top:1px solid var(--border);padding:16px 0}.faq summary{cursor:pointer;font-weight:600}.faq p{color:var(--muted)}
footer{border-top:1px solid var(--border);padding:28px 0;color:var(--muted);font-size:14px}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(max-width:640px){.links a:not(:last-child){display:none}main{padding:48px 0 64px}}
`

function page({ lang, title, desc, canonical, alternates, body, schema }) {
  const t = i18n[lang]
  const dir = lang === "ar" ? "rtl" : "ltr"
  const other = lang === "ar" ? "en" : "ar"
  return `<!doctype html>
<html lang="${lang}" dir="${dir}" data-theme="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="dark light" />
<meta name="referrer" content="strict-origin-when-cross-origin" />
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://api.web3forms.com; object-src 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com" />
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
<meta name="description" content="${esc(desc)}" />
<meta name="author" content="NEDLSALAH" />
<meta name="theme-color" content="#0e0d12" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="NEDLSALAH" />
<meta property="og:locale" content="${lang === "ar" ? "ar_AE" : "en_US"}" />
<meta property="og:locale:alternate" content="${lang === "ar" ? "en_US" : "ar_AE"}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${SITE}/img/${lang === "ar" ? "og-cover-ar.png" : "og-cover.png"}" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(title)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(desc)}" />
<meta name="twitter:image" content="${SITE}/img/${lang === "ar" ? "og-cover-ar.png" : "og-cover.png"}" />
<meta name="twitter:image:alt" content="${esc(title)}" />
<link rel="canonical" href="${canonical}" />
${alternates.map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`).join("\n")}
${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,"\\u003c")}</script>` : ""}
<link rel="icon" type="image/png" sizes="32x32" href="/Web-v1/img/favicon/favicon-32x32.png" />
<title>${esc(title)}</title>
<style>${css}</style>
</head>
<body>
<header><div class="wrap"><nav>
<a class="logo" href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/"}">NEDL<span>SALAH</span></a>
<div class="links">
<a href="${lang === "ar" ? "/Web-v1/ar/work/" : "/Web-v1/work/"}">${esc(t.nav_work)}</a>
<a href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/#services"}">${esc(t.nav_services)}</a>
<a href="/Web-v1/#contact">${esc(t.nav_contact)}</a>
<a href="${alternates.find(([l]) => l === other)[1]}" hreflang="${other}">${other.toUpperCase()}</a>
</div></nav></div></header>
<main><div class="wrap">${body}</div></main>
<footer><div class="wrap"><p>NEDLSALAH · ${esc(t.svc_desc)}</p><div class="links" style="flex-wrap:wrap">${services.map((x)=>`<a href="/Web-v1/${lang === "ar" ? "ar/" : ""}services/${x.slug}/">${esc(t[`svc${x.n}_title`])}</a>`).join("")}<a href="${lang === "ar" ? "/Web-v1/ar/work/" : "/Web-v1/work/"}">${esc(t.nav_work)}</a><a href="/Web-v1/#contact">${esc(t.nav_contact)}</a></div></div></footer>
</body>
</html>
`
}

const urls = []
function write(rel, html) {
  const file = path.join(root, "public", rel)
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const lang of ["en", "ar"]) {
  const t = i18n[lang]
  for (const s of services) {
    const title = t[`svc${s.n}_title`]
    const desc = t[`svc${s.n}_desc`]
    const items = [1, 2, 3, 4].map((i) => t[`svc${s.n}_li${i}`])
    const enUrl = `${SITE}/services/${s.slug}/`
    const arUrl = `${SITE}/ar/services/${s.slug}/`
    const canonical = lang === "ar" ? arUrl : enUrl
    const waText = encodeURIComponent(lang === "ar" ? `مرحباً، أحتاج: ${title}` : `Hi, I need: ${title}`)
    const faqNums = [1,2,3,4,5,6,7,8]
    const workDesc = s.work === "video" ? t.work_video_desc : s.work === "photo" ? t.work_photo_desc : t.work_design_desc
    const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/"}">NEDLSALAH</a><span>/</span><a href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/#services"}">${esc(t.nav_services)}</a><span>/</span><span aria-current="page">${esc(title)}</span></nav>
<p class="eyebrow">${esc(t.svc_eyebrow)}</p>
<h1>${esc(title)}</h1>
<p class="lead">${esc(desc)} ${esc(t.svc_desc)}</p>
<section class="section"><h2>${esc(t.svc_learn)}</h2><ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></section>
<section class="section"><h2>${esc(strip(t.why_title))}</h2><p class="lead">${esc(t.why_desc)}</p><div class="grid">${[1,2,3,4].map((i)=>`<div class="card"><h3>${esc(t[`why${i}_title`])}</h3><p>${esc(t[`why${i}_desc`])}</p></div>`).join("")}</div></section>
<section class="section"><h2>${esc(strip(t.about_title))}</h2><p class="lead">${esc(t.about_p1)} ${esc(t.about_p2)}</p><ul><li>${esc(t.about_c1)}</li><li>${esc(t.about_c2)}</li><li>${esc(t.about_c3)}</li></ul></section>
<section class="section"><h2>${esc(strip(t.work_title))}</h2><p class="lead">${esc(workDesc)} ${esc(t.work_note)}</p></section>
<div class="cta">
<a class="btn" href="${WA}?text=${waText}" target="_blank" rel="noopener noreferrer">${esc(t.hero_cta_services)}</a>
<a class="btn ghost" href="/Web-v1/#/work/${s.work}">${esc(t.svc_examples)}</a>
<a class="btn ghost" href="/Web-v1/${lang === "ar" ? "ar/" : ""}work/${s.work}/">${esc(t[`filter_${s.work}`])}</a>
<a class="btn ghost" href="/Web-v1/#contact">${esc(t.nav_contact)}</a>
</div>
<section class="faq"><h2>${esc(t.svc_related)}</h2><div class="grid">${services.filter((x) => x.n !== s.n).map((x) => `<a class="card" href="/Web-v1/${lang === "ar" ? "ar/" : ""}services/${x.slug}/" style="text-decoration:none"><h3>${esc(t[`svc${x.n}_title`])}</h3><p>${esc(t[`svc${x.n}_desc`])}</p></a>`).join("")}</div></section>
<section class="faq"><h2>${esc(strip(t.faq_title))}</h2><p class="lead">${esc(t.faq_desc)}</p>
${faqNums.map((i) => `<details><summary>${esc(t[`faq${i}_q`])}</summary><p>${esc(t[`faq${i}_a`])}</p></details>`).join("")}
</section>`
    write(lang === "ar" ? `ar/services/${s.slug}/index.html` : `services/${s.slug}/index.html`, page({
      lang,
      title: `${title} | NEDLSALAH`,
      desc,
      canonical,
      alternates: [["en", enUrl], ["ar", arUrl], ["x-default", enUrl]],
      body,
      schema: { "@context": "https://schema.org", "@graph": [
        { "@type": "Service", name: title, description: desc, url: canonical, inLanguage: lang, provider: { "@type": "Person", name: "NEDLSALAH", url: `${SITE}/` }, areaServed: ["AE", "Worldwide"], serviceType: title },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "NEDLSALAH", item: lang === "ar" ? `${SITE}/ar/` : `${SITE}/` }, { "@type": "ListItem", position: 2, name: title, item: canonical }] },
        { "@type": "FAQPage", mainEntity: [1,2,3,4,5,6,7,8].map((i) => ({ "@type": "Question", name: t[`faq${i}_q`], acceptedAnswer: { "@type": "Answer", text: t[`faq${i}_a`] } })) },
      ] },
    }))
    urls.push({ loc: canonical, en: enUrl, ar: arUrl, priority: "0.8" })
  }
}

// Static, indexable work overview and category pages in both languages.
// The interactive galleries stay at hash routes; these pages give crawlers
// and AI answers a real URL, true counts, context, and internal links.
for (const lang of ["en", "ar"]) {
  const t = i18n[lang]
  const prefix = lang === "ar" ? "ar/" : ""
  const faqSection = `<section class="faq"><h2>${esc(strip(t.faq_title))}</h2><p class="lead">${esc(t.faq_desc)}</p>${[1,2,3,4,5,6,7,8].map((i) => `<details><summary>${esc(t[`faq${i}_q`])}</summary><p>${esc(t[`faq${i}_a`])}</p></details>`).join("")}</section>`
  const faqSchema = { "@type": "FAQPage", mainEntity: [1,2,3,4,5,6,7,8].map((i) => ({ "@type": "Question", name: t[`faq${i}_q`], acceptedAnswer: { "@type": "Answer", text: t[`faq${i}_a`] } })) }
  const countLabel = (c) => c.slug === "design" ? t[c.countKey] : `${c.count} ${t[c.countKey]}`
  const categoryCards = workCategories.map((c) => `<a class="card" href="/Web-v1/${prefix}work/${c.slug}/" style="text-decoration:none"><p class="count">${c.count}</p><h3>${esc(t[`filter_${c.slug}`])}</h3><p>${esc(t[c.descKey])}</p></a>`).join("")

  const overviewEn = `${SITE}/work/`
  const overviewAr = `${SITE}/ar/work/`
  const overviewCanonical = lang === "ar" ? overviewAr : overviewEn
  const overviewTitle = strip(t.work_page_title)
  write(`${prefix}work/index.html`, page({
    lang,
    title: `${overviewTitle} | NEDLSALAH`,
    desc: t.work_page_desc,
    canonical: overviewCanonical,
    alternates: [["en", overviewEn], ["ar", overviewAr], ["x-default", overviewEn]],
    body: `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/"}">NEDLSALAH</a><span>/</span><span aria-current="page">${esc(t.nav_work)}</span></nav>
<p class="eyebrow">${esc(t.work_eyebrow)}</p>
<h1>${esc(overviewTitle)}</h1>
<p class="lead">${esc(t.work_page_desc)} ${esc(t.work_desc)}</p>
<div class="grid">${categoryCards}</div>
<section class="section"><h2>${esc(strip(t.work_title))}</h2><p class="lead">${esc(t.work_note)}</p></section>
<div class="cta"><a class="btn" href="${WA}" target="_blank" rel="noopener noreferrer">${esc(t.work_cta)}</a><a class="btn ghost" href="/Web-v1/#/work/design">${esc(t.work_view_all)}</a><a class="btn ghost" href="/Web-v1/#contact">${esc(t.nav_contact)}</a></div>
${faqSection}`,
    schema: { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: overviewTitle, description: t.work_page_desc, url: overviewCanonical, inLanguage: lang },
      { "@type": "ItemList", itemListElement: workCategories.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: t[`filter_${c.slug}`], url: `${SITE}/${prefix}work/${c.slug}/` })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "NEDLSALAH", item: lang === "ar" ? `${SITE}/ar/` : `${SITE}/` }, { "@type": "ListItem", position: 2, name: t.nav_work, item: overviewCanonical }] },
      faqSchema,
    ] },
  }))
  urls.push({ loc: overviewCanonical, en: overviewEn, ar: overviewAr, priority: "0.9" })

  for (const c of workCategories) {
    const enUrl = `${SITE}/work/${c.slug}/`
    const arUrl = `${SITE}/ar/work/${c.slug}/`
    const canonical = lang === "ar" ? arUrl : enUrl
    const title = t[`filter_${c.slug}`]
    const desc = t[c.descKey]
    const related = services.filter((s) => s.work === c.slug)
    const waText = encodeURIComponent(lang === "ar" ? `مرحباً، أريد عملاً مشابهاً: ${title}` : `Hi, I want something like this: ${title}`)
    write(`${prefix}work/${c.slug}/index.html`, page({
      lang,
      title: `${title} | NEDLSALAH`,
      desc,
      canonical,
      alternates: [["en", enUrl], ["ar", arUrl], ["x-default", enUrl]],
      body: `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${lang === "ar" ? "/Web-v1/ar/" : "/Web-v1/"}">NEDLSALAH</a><span>/</span><a href="/Web-v1/${prefix}work/">${esc(t.nav_work)}</a><span>/</span><span aria-current="page">${esc(title)}</span></nav>
<p class="eyebrow">${esc(t.work_eyebrow)}</p>
<h1>${esc(title)}</h1>
<p class="lead">${esc(desc)} ${esc(t.work_desc)}</p>
<div class="grid"><div class="card"><p class="count">${c.count}</p><h2>${esc(countLabel(c))}</h2><p>${esc(t.work_note)}</p></div>${workCategories.filter((x) => x.slug !== c.slug).map((x) => `<a class="card" href="/Web-v1/${prefix}work/${x.slug}/" style="text-decoration:none"><p class="count">${x.count}</p><h2>${esc(t[`filter_${x.slug}`])}</h2><p>${esc(t[x.descKey])}</p></a>`).join("")}</div>
<div class="cta"><a class="btn" href="${WA}?text=${waText}" target="_blank" rel="noopener noreferrer">${esc(t.work_cta)}</a><a class="btn ghost" href="/Web-v1/#/work/${c.slug}">${esc(t.work_view_all)}</a><a class="btn ghost" href="/Web-v1/#contact">${esc(t.nav_contact)}</a></div>
<section class="faq"><h2>${esc(t.svc_related)}</h2><div class="grid">${related.map((s) => `<a class="card" href="/Web-v1/${prefix}services/${s.slug}/" style="text-decoration:none"><h3>${esc(t[`svc${s.n}_title`])}</h3><p>${esc(t[`svc${s.n}_desc`])}</p></a>`).join("")}</div></section>
${c.slug==="design"?`<section class="section"><h2>${esc(t.work_more_design)}</h2><div class="grid">${designProjects.map((pr)=>`<a class="card" href="/Web-v1/${prefix}work/design/${pr.slug}/" style="text-decoration:none"><h3>${esc(t[`gal_d${pr.n}`])}</h3><p>${esc(t.work_design_desc)}</p></a>`).join("")}</div></section>`:""}
${faqSection}`,
      schema: { "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: lang },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "NEDLSALAH", item: lang === "ar" ? `${SITE}/ar/` : `${SITE}/` }, { "@type": "ListItem", position: 2, name: t.nav_work, item: `${SITE}/${prefix}work/` }, { "@type": "ListItem", position: 3, name: title, item: canonical }] },
        faqSchema,
      ] },
    }))
    urls.push({ loc: canonical, en: enUrl, ar: arUrl, priority: "0.85" })
  }
}


// Static bilingual design project pages: one real URL per project for
// crawlers/AI citation, linking into the interactive gallery detail.
for (const lang of ["en","ar"]) {
  const t=i18n[lang]; const prefix=lang==="ar"?"ar/":""
  const faqSection=`<section class="faq"><h2>${esc(strip(t.faq_title))}</h2><p class="lead">${esc(t.faq_desc)}</p>${[1,2,3,4,5,6,7,8].map((i)=>`<details><summary>${esc(t[`faq${i}_q`])}</summary><p>${esc(t[`faq${i}_a`])}</p></details>`).join("")}</section>`
  const faqSchema={ "@type":"FAQPage", mainEntity:[1,2,3,4,5,6,7,8].map((i)=>({ "@type":"Question", name:t[`faq${i}_q`], acceptedAnswer:{ "@type":"Answer", text:t[`faq${i}_a`] } })) }
  for (const pr of designProjects) {
    const title=t[`gal_d${pr.n}`]; const desc=`${title}. ${t.work_design_desc}`
    const enUrl=`${SITE}/work/design/${pr.slug}/`; const arUrl=`${SITE}/ar/work/design/${pr.slug}/`
    const canonical=lang==="ar"?arUrl:enUrl
    const waText=encodeURIComponent(lang==="ar"?`مرحباً، أريد عملاً مشابهاً: ${title}`:`Hi, I want something like this: ${title}`)
    write(`${prefix}work/design/${pr.slug}/index.html`, page({ lang, title:`${title} | NEDLSALAH`, desc, canonical,
      alternates:[["en",enUrl],["ar",arUrl],["x-default",enUrl]],
      body:`
<nav class="crumbs" aria-label="Breadcrumb"><a href="${lang==="ar"?"/Web-v1/ar/":"/Web-v1/"}">NEDLSALAH</a><span>/</span><a href="/Web-v1/${prefix}work/">${esc(t.nav_work)}</a><span>/</span><a href="/Web-v1/${prefix}work/design/">${esc(t.filter_design)}</a><span>/</span><span aria-current="page">${esc(title)}</span></nav>
<p class="eyebrow">${esc(t.work_eyebrow)}</p><h1>${esc(title)}</h1>
<p class="lead">${esc(t.work_design_desc)} ${esc(t.work_desc)}</p>
<p class="lead">${esc(t.work_note)}</p>
<div class="cta"><a class="btn" href="/Web-v1/#/work/design/${pr.slug}">${esc(t.work_open_project)}</a><a class="btn ghost" href="${WA}?text=${waText}" target="_blank" rel="noopener noreferrer">${esc(t.work_cta)}</a><a class="btn ghost" href="/Web-v1/${prefix}services/post-graphic-design/">${esc(t.svc2_title)}</a></div>
<section class="section"><h2>${esc(t.work_more_design)}</h2><div class="grid">${designProjects.filter((x)=>x.slug!==pr.slug).map((x)=>`<a class="card" href="/Web-v1/${prefix}work/design/${x.slug}/" style="text-decoration:none"><h3>${esc(t[`gal_d${x.n}`])}</h3><p>${esc(t.work_design_desc)}</p></a>`).join("")}</div></section>
${faqSection}`,
      schema:{ "@context":"https://schema.org", "@graph":[
        { "@type":"CreativeWork", name:title, description:desc, url:canonical, inLanguage:lang, creator:{ "@type":"Person", name:"NEDLSALAH", url:`${SITE}/` }, isPartOf:{ "@type":"CollectionPage", name:t.filter_design, url:`${SITE}/${prefix}work/design/` } },
        { "@type":"BreadcrumbList", itemListElement:[{ "@type":"ListItem", position:1, name:"NEDLSALAH", item:lang==="ar"?`${SITE}/ar/`:`${SITE}/` },{ "@type":"ListItem", position:2, name:t.nav_work, item:`${SITE}/${prefix}work/` },{ "@type":"ListItem", position:3, name:t.filter_design, item:`${SITE}/${prefix}work/design/` },{ "@type":"ListItem", position:4, name:title, item:canonical }] },
        faqSchema ] } }))
    urls.push({ loc:canonical, en:enUrl, ar:arUrl, priority:"0.75" })
  }
}

// Arabic home counterpart
{
  const t = i18n.ar
  const cards = services.map((s) => `
<a class="card" href="/Web-v1/ar/services/${s.slug}/" style="text-decoration:none">
<h3>${esc(t[`svc${s.n}_title`])}</h3><p>${esc(t[`svc${s.n}_desc`])}</p></a>`).join("")
  const body = `
<p class="eyebrow">${esc(t.hero_badge)}</p>
<h1>${esc(t.hero_h1)}</h1>
<p class="lead">${esc(t.hero_lead)}</p>
<div class="cta"><a class="btn" href="${WA}" target="_blank" rel="noopener noreferrer">${esc(t.hero_cta_services)}</a>
<a class="btn ghost" href="/Web-v1/ar/work/">${esc(t.work_view_all)}</a></div>
<div class="grid">${cards}</div><section class="section"><h2>${esc(strip(t.why_title))}</h2><p class="lead">${esc(t.why_desc)}</p><div class="grid">${[1,2,3,4].map((i)=>`<div class="card"><h3>${esc(t[`why${i}_title`])}</h3><p>${esc(t[`why${i}_desc`])}</p></div>`).join("")}</div></section><section class="faq"><h2>${esc(strip(t.faq_title))}</h2>${[1,2,3,4,5,6,7,8].map((i)=>`<details><summary>${esc(t[`faq${i}_q`])}</summary><p>${esc(t[`faq${i}_a`])}</p></details>`).join("")}</section>`
  write("ar/index.html", page({
    lang: "ar",
    title: `NEDLSALAH | ${t.hero_h1}`,
    desc: t.hero_lead,
    canonical: `${SITE}/ar/`,
    alternates: [["en", `${SITE}/`], ["ar", `${SITE}/ar/`], ["x-default", `${SITE}/`]],
    body,
    schema: { "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", name: t.hero_h1, description: t.hero_lead, url: `${SITE}/ar/`, inLanguage: "ar" },
      { "@type": "FAQPage", mainEntity: [1,2,3,4,5,6,7,8].map((i) => ({ "@type": "Question", name: t[`faq${i}_q`], acceptedAnswer: { "@type": "Answer", text: t[`faq${i}_a`] } })) },
    ] },
  }))
}

const sitemapUrls = [
  { loc: `${SITE}/`, en: `${SITE}/`, ar: `${SITE}/ar/`, priority: "1.0" },
  { loc: `${SITE}/ar/`, en: `${SITE}/`, ar: `${SITE}/ar/`, priority: "1.0" },
  ...urls,
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${u.en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${u.ar}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${u.en}" />
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`
writeFileSync(path.join(root, "public/sitemap.xml"), sitemap)
console.log(`Generated ${urls.length} service/work pages + Arabic home, sitemap with ${sitemapUrls.length} URLs`)
