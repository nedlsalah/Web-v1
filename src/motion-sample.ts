// Motion SAMPLE preview only: active solely with ?motion=sample in the URL.
// Default homepage is untouched. Strong, visible values on purpose.
export function initMotionSample() {
  if (!new URLSearchParams(location.search).has("motion")) return
  if (new URLSearchParams(location.search).get("motion") !== "sample") return

  const css = `
  .ms-badge{position:fixed;left:12px;bottom:12px;z-index:90;background:#0892b1;color:#fff;font:700 11px/1 system-ui;letter-spacing:.14em;padding:9px 12px;border-radius:999px;box-shadow:0 10px 30px rgba(8,146,177,.5);pointer-events:none}
  #hero{position:relative}
  .ms-dots{position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:radial-gradient(circle,rgba(37,189,220,.85) 1.6px,transparent 1.7px);background-size:26px 26px;-webkit-mask-image:radial-gradient(420px circle at var(--msx,50%) var(--msy,40%),#000 0%,transparent 70%);mask-image:radial-gradient(420px circle at var(--msx,50%) var(--msy,40%),#000 0%,transparent 70%)}
  .ms-rot{display:block;height:1.15em;overflow:hidden;margin-top:.12em}
  .ms-rot span{display:block;color:#25bddc;transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .6s}
  .ms-rot span.ms-out{transform:translateY(-110%);opacity:0}
  .ms-rot span.ms-in{transform:translateY(110%);opacity:0;transition:none}
  #services ol li{position:relative;isolation:isolate;transition:transform .45s cubic-bezier(.22,1,.36,1)}
  #services ol li::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#0892b1,#067490);transform:scaleY(0);transform-origin:bottom;transition:transform .5s cubic-bezier(.22,1,.36,1);border-radius:10px}
  #services ol li:hover::before,#services ol li:active::before,#services ol li:focus-within::before{transform:scaleY(1)}
  #services ol li:hover,#services ol li:active{transform:translateX(6px)}
  [dir=rtl] #services ol li:hover,[dir=rtl] #services ol li:active{transform:translateX(-6px)}
  #services ol li:hover *{color:#fff!important}
  .ms-preview{position:fixed;width:220px;height:280px;border-radius:18px;overflow:hidden;pointer-events:none;z-index:80;opacity:0;transform:scale(.9) rotate(0deg);transition:opacity .35s,transform .45s cubic-bezier(.22,1,.36,1);box-shadow:0 30px 60px rgba(0,0,0,.55)}
  .ms-preview img{width:100%;height:100%;object-fit:cover}
  .ms-preview.ms-show{opacity:1}
  .work-frame{overflow:hidden}
  .work-frame img{transition:transform .7s cubic-bezier(.22,1,.36,1)!important}
  .work-frame:hover img,.work-frame:active img,.work-frame:focus-visible img{transform:scale(1.14)}
  .ms-cursor{position:fixed;z-index:95;width:76px;height:76px;border-radius:50%;background:#0892b1;color:#fff;display:grid;place-items:center;font:800 14px system-ui;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(.6);transition:opacity .25s,transform .35s cubic-bezier(.22,1,.36,1)}
  .ms-cursor.ms-show{opacity:1;transform:translate(-50%,-50%) scale(1)}
  @media (max-width:1023px){.ms-preview,.ms-cursor{display:none}.work-frame:active{transform:scale(.97)}#services ol li:active::before{transform:scaleY(1)}}
  `
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style)
  const badge = document.createElement("div"); badge.className = "ms-badge"; badge.textContent = "MOTION SAMPLE"; document.body.appendChild(badge)
  const preview = document.createElement("div"); preview.className = "ms-preview"; preview.innerHTML = "<img alt=''>"; document.body.appendChild(preview)
  const cursor = document.createElement("div"); cursor.className = "ms-cursor"; document.body.appendChild(cursor)
  const fine = matchMedia("(hover:hover) and (pointer:fine) and (min-width:1024px)").matches
  let lastX = 0

  const setup = () => {
    const ar = document.documentElement.lang === "ar" || document.dir === "rtl"
    cursor.textContent = ar ? "عرض" : "View"
    const hero = document.getElementById("hero")
    if (hero && !hero.querySelector(".ms-dots")) {
      const d = document.createElement("div"); d.className = "ms-dots"; hero.prepend(d)
      hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--msx", ((e.clientX - r.left) / r.width * 100) + "%"); hero.style.setProperty("--msy", ((e.clientY - r.top) / r.height * 100) + "%") })
    }
    const h1 = hero?.querySelector("h1")
    if (h1 && !h1.querySelector(".ms-rot")) {
      const words = ar ? ["تسويق", "تصميم", "مواقع", "محتوى"] : ["Marketing", "Design", "Websites", "Content"]
      const rot = document.createElement("span"); rot.className = "ms-rot"; rot.setAttribute("aria-hidden", "true")
      const w = document.createElement("span"); w.textContent = words[0]; rot.appendChild(w); h1.appendChild(rot)
      let i = 0
      setInterval(() => { if (!document.contains(w)) return; w.classList.add("ms-out"); setTimeout(() => { i = (i + 1) % words.length; w.textContent = words[i]; w.classList.remove("ms-out"); w.classList.add("ms-in"); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.remove("ms-in"))) }, 600) }, 2200)
    }
    if (fine) {
      document.querySelectorAll<HTMLElement>("#services ol li:not([data-ms])").forEach((li, idx) => {
        li.dataset.ms = "1"
        li.addEventListener("pointerenter", () => {
          const imgs = [...document.querySelectorAll<HTMLImageElement>("#work .work-frame img")].map(x => x.src).filter(Boolean)
          const img = preview.querySelector("img")!; if (imgs.length) img.src = imgs[idx % imgs.length]
          preview.classList.add("ms-show")
        })
        li.addEventListener("pointerleave", () => preview.classList.remove("ms-show"))
      })
      document.querySelectorAll<HTMLElement>(".work-frame:not([data-ms])").forEach(el => {
        el.dataset.ms = "1"
        el.addEventListener("pointerenter", () => cursor.classList.add("ms-show"))
        el.addEventListener("pointerleave", () => cursor.classList.remove("ms-show"))
      })
    }
  }
  if (fine) addEventListener("pointermove", (e) => {
    cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px"
    const tilt = Math.max(-8, Math.min(8, (e.clientX - lastX) * 0.6)); lastX = e.clientX
    preview.style.left = (e.clientX + 24) + "px"; preview.style.top = (e.clientY - 140) + "px"
    preview.style.transform = preview.classList.contains("ms-show") ? `scale(1) rotate(${tilt}deg)` : "scale(.9)"
  }, { passive: true })
  setup(); setInterval(setup, 800)
}
