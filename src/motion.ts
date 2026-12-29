// Premium motion system v1: vanilla, no libraries, cleanup-safe, SPA-aware via MutationObserver.
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine) and (min-width:1024px)");
const isAr = () => document.documentElement.dir === "rtl" || document.documentElement.lang.startsWith("ar");

function preloader() {
  if (reduced || document.getElementById("preloader")) return;
  const el = document.createElement("div");
  el.id = "preloader"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="pl-logo">NEDL<span>SALAH</span></div>';
  document.body.appendChild(el);
  const done = () => { el.classList.add("done"); setTimeout(() => el.remove(), 600); };
  setTimeout(done, 700); // max total ~1.2s, never blocks if JS later fails
}

function cursor() {
  if (reduced || !fine.matches) return;
  const el = document.createElement("div"); el.id = "cursor";
  el.innerHTML = '<span class="cur-label"></span>';
  document.body.appendChild(el);
  document.documentElement.classList.add("cur-on");
  const label = el.querySelector(".cur-label") as HTMLElement;
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY; el.classList.add("on");
    const t = e.target as HTMLElement;
    const input = t.closest("input,textarea,select");
    el.style.opacity = input ? "0" : "";
    const view = t.closest(".work-frame, #work figure a, #work figure button");
    const drag = t.closest(".tst-viewport");
    const link = t.closest("a,button,[role=button]");
    el.classList.toggle("view", !!view && !drag);
    el.classList.toggle("drag", !!drag);
    el.classList.toggle("link", !!link && !view && !drag);
    label.textContent = drag ? (isAr() ? "اسحب" : "Drag") : isAr() ? "عرض" : "View";
  }, { passive: true });
  addEventListener("pointerdown", () => el.classList.add("down"));
  addEventListener("pointerup", () => el.classList.remove("down"));
  document.addEventListener("mouseleave", () => el.classList.remove("on"));
  (function loop() {
    x += (tx - x) * 0.15; y += (ty - y) * 0.15;
    el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
}

function magnetic() {
  if (reduced || !fine.matches) return;
  document.addEventListener("pointermove", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('a[class*="rounded-full"],button[class*="rounded-full"]');
    document.querySelectorAll<HTMLElement>("[data-mag]").forEach((el) => { if (el !== b) { el.style.translate = ""; el.removeAttribute("data-mag"); } });
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.setAttribute("data-mag", "1");
    b.style.transition = "translate .45s cubic-bezier(.22,1,.36,1),box-shadow .45s";
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.3}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    b.style.boxShadow = "0 14px 34px -16px var(--glow)";
  }, { passive: true });
  document.addEventListener("pointerout", (e) => {
    const b = (e.target as HTMLElement).closest?.<HTMLElement>("[data-mag]");
    if (b && !b.contains(e.relatedTarget as Node)) { b.style.translate = ""; b.style.boxShadow = ""; b.removeAttribute("data-mag"); }
  });
}

function headerScroll() {
  const h = document.querySelector("header"); if (!h) return;
  const f = () => h.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", f, { passive: true }); f();
}

function heroDots() {
  const hero = document.getElementById("hero"); if (!hero || reduced) return;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, { passive: true });
}

function wordReveal() {
  if (reduced) return;
  const p = document.querySelector<HTMLElement>("#hero p, #about p");
  document.querySelectorAll<HTMLElement>("section p").forEach((el) => {
    if (el.textContent && el.textContent.length > 90 && !el.dataset.wr && el.children.length===0) {
      el.dataset.wr = "1"; el.classList.add("wr");
      el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    }
  });
  const scrub = () => document.querySelectorAll<HTMLElement>(".wr").forEach((el) => {
    const r = el.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
    const words = el.querySelectorAll(".w");
    words.forEach((w, i) => w.classList.toggle("on", i / words.length <= prog));
  });
  addEventListener("scroll", scrub, { passive: true }); scrub();
  void p;
}

function servicePreview() {
  if (reduced || !fine.matches) return;
  const list = document.querySelector("#services ul, #services ol"); if (!list) return;
  const pv = document.createElement("div"); pv.id = "svc-preview"; document.body.appendChild(pv);
  let lastX = 0;
  list.addEventListener("pointermove", (e) => {
    const pe = e as PointerEvent;
    const li = (pe.target as HTMLElement).closest("li");
    if (!li) { pv.classList.remove("on"); return; }
    const icon = li.querySelector("svg");
    if (icon && pv.dataset.for !== li.textContent?.slice(0, 20)) { pv.innerHTML = icon.outerHTML; pv.dataset.for = li.textContent?.slice(0, 20); }
    const tilt = Math.max(-8, Math.min(8, (pe.clientX - lastX) * 0.6)); lastX = pe.clientX;
    pv.style.left = `${pe.clientX + 24}px`; pv.style.top = `${pe.clientY - 140}px`;
    pv.style.rotate = `${tilt}deg`; pv.classList.add("on");
  });
  list.addEventListener("pointerleave", () => pv.classList.remove("on"));
}

function statsCount() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target as HTMLElement; const end = parseInt(el.textContent || "0", 10);
    if (!end || reduced) return;
    const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 900); el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.4 });
  document.querySelectorAll<HTMLElement>("#work [class*=tabular], #hero [class*=tabular]").forEach((el) => { if (/^\d+$/.test(el.textContent?.trim() || "")) io.observe(el); });
}

function imageClip() {
  if (reduced) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll<HTMLElement>("#about img, #why img").forEach((img) => { img.classList.add("clip-rv"); io.observe(img); });
}

export function initMotion() {
  preloader(); cursor(); magnetic(); headerScroll(); heroDots();
  const run = () => { wordReveal(); servicePreview(); statsCount(); imageClip(); headerScroll(); heroDots(); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", run); else run();
  let t: ReturnType<typeof setTimeout>;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(run, 400); }).observe(document.body, { childList: true, subtree: false });
}
