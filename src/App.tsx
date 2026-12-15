import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowUp, ArrowUpRight, Award, Camera, Check, ChevronLeft, ChevronRight, Clapperboard,
  CodeXml, Ear, Languages, Layers, Megaphone, Menu, MonitorSmartphone, Moon,
  MousePointerClick, Palette, PenTool, Play, Plus, SearchCheck, Send, Sun, Target, TrendingUp, Video, X,
} from "lucide-react"
import dict from "@/data/i18n.json"
import { cn } from "@/lib/utils"

type Lang = "en" | "ar"
const D = dict as unknown as Record<Lang, Record<string, string | string[]>>
const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } },
}
const EMAIL = "nedlsalah@gmail.com"
/* Web3Forms public access key (free plan), submissions land in EMAIL above.
   Public by design: it only routes mail to that inbox, it is not a secret. */
const WEB3FORMS_KEY = "4c0ffb45-2512-4bef-ad61-73d131bedf59"
const WHATSAPP = "https://wa.me/971588546363"
const wa = (t: (k: string) => string) => `${WHATSAPP}?text=${encodeURIComponent(t("wa_msg"))}`
const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"

const NAV = [["work", "nav_work"], ["services", "nav_services"], ["about", "nav_about"], ["skills", "nav_skills"], ["contact", "nav_contact"]] as const
/* Selected work shown inside the site: design, photography, and video.
   No client websites, names, screenshots, or outbound work links. */
const DESIGN_WORK = ["beni-mellal", "food-social", "robot-burger", "bonita", "social-vol1", "flyers"] as const
const PHOTO_WORK = [1, 2, 3, 4, 5, 6, 7, 8] as const
const VIDEO_WORK = [
  { id: "exterior", dur: "0:25" },
  { id: "flame", dur: "0:19" },
  { id: "buffet", dur: "0:30" },
  { id: "coffee", dur: "0:14" },
] as const
const FILTERS = [["design", "filter_design"], ["photo", "filter_photo"], ["video", "filter_video"]] as const
const SKILLS: [string, string[]][] = [
  ["sk_marketing", ["Meta Ads", "Google Ads", "SEO", "Google Analytics"]],
  ["sk_web", ["WordPress", "WooCommerce", "HTML", "CSS", "Responsive Design"]],
  ["sk_design", ["Adobe Photoshop", "Adobe Illustrator", "Adobe Lightroom", "Canva"]],
  ["sk_content", ["Motion Graphics", "CapCut"]],
]
const CERTS = ["Google", "Udacity", "OpenClassrooms", "Coursera"]
const SKILL_ICONS: Record<string, typeof TrendingUp> = {
  sk_marketing: TrendingUp, sk_web: CodeXml, sk_design: PenTool, sk_content: Clapperboard, sk_languages: Languages,
}
const WHY_ICONS = [Ear, SearchCheck, Layers, Target]
const SVC_ICONS = [Megaphone, Palette, Video, MousePointerClick, MonitorSmartphone, Camera]
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1)

/* Lightweight scroll reveal: plain div + one IntersectionObserver (in App).
   Hidden state only applies under html.rv-on, which JS adds after mount, no JS / no observer / fx-off => content simply visible.
   No prefers-reduced-motion gate (owner requirement, same as marquee):
   owner's Windows Chrome reports reduced-motion and must still see it. */
function R({ children, className, d = 0 }: { children: ReactNode; className?: string; d?: number }) {
  return <div className={cn("rv", className)} style={d ? { transitionDelay: `${d}ms` } : undefined}>{children}</div>
}
function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return <div className="rv"><p className="mb-1.5 flex items-center gap-2.5 text-[13px] sm:text-sm font-medium tracking-wide text-accent"><span className="tabular-nums opacity-70">{n}</span><span className="h-px w-8 bg-accent/50" />{children}</p></div>
}
function Heading({ text, className }: { text: string; className?: string }) {
  const [a, ...rest] = text.split(/<span>|<\/span>/).filter(Boolean)
  return <div className="rv" style={{ transitionDelay: "60ms" }}><h2 className={cn("font-display text-[1.75rem] font-bold leading-[1.05] sm:text-4xl", className)}>{a}<span className="text-accent">{rest.join("")}</span></h2></div>
}
const Section = ({ id, alt, children }: { id: string; alt?: boolean; children: ReactNode }) => (
  <section id={id} className={cn("relative scroll-mt-24 overflow-hidden py-10 sm:py-12 lg:py-14", alt && "bg-surface/60")}><div className="relative mx-auto w-full max-w-[1120px] px-5 sm:px-8">{children}</div></section>
)

/* Brand-cyan scroll progress, plain scroll listener, transform only */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const max = document.documentElement.scrollHeight - innerHeight
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#7be3f5] via-[#25bddc] to-[#0892b1]" />
}

/* Compact contact form -> Web3Forms (fetch JSON, no library).
   Honeypot "botcheck" field for spam; native required/type validation. */
function ContactForm({ t }: { t: (k: string) => string }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const field = "w-full rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition focus:border-accent focus:outline-none"
  const label = "mb-1.5 block text-xs font-medium text-muted-foreground"
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "sending") return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setState("sending")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New website enquiry: ${data.service || "General"}`,
          from_name: "NEDLSALAH Website",
          ...data,
          botcheck: Boolean(data.botcheck),
        }),
      })
      const json = await res.json().catch(() => null)
      if (res.ok && json?.success) { setState("success"); form.reset() }
      else setState("error")
    } catch { setState("error") }
  }
  return (
    <form onSubmit={submit} className="text-start" noValidate={false}>
      <p className="font-display text-base font-semibold">{t("form_title")}</p>
      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>{t("form_name")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-name" name="name" required autoComplete="name" placeholder={t("form_name_ph")} className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>{t("form_email")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" dir="ltr" placeholder={t("form_email_ph")} className={cn(field, "text-start")} />
        </div>
      </div>
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className={label}>{t("form_phone")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" placeholder={t("form_phone_ph")} className={cn(field, "text-start")} />
        </div>
        <div>
          <label htmlFor="cf-service" className={label}>{t("form_service")} <span aria-hidden="true" className="text-accent">*</span></label>
          <select id="cf-service" name="service" required defaultValue="" className={field}>
            <option value="" disabled>{t("form_service_ph")}</option>
            {range(6).map((n) => <option key={n} value={t(`svc${n}_title`)}>{t(`svc${n}_title`)}</option>)}
            <option value={t("form_other")}>{t("form_other")}</option>
          </select>
        </div>
      </div>
      <div className="mt-3.5">
        <label htmlFor="cf-message" className={label}>{t("form_message")} <span aria-hidden="true" className="text-accent">*</span></label>
        <textarea id="cf-message" name="message" required rows={3} placeholder={t("form_message_ph")} className={cn(field, "resize-none")} />
      </div>
      {/* Honeypot: hidden from people, bots fill it and get rejected */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={state === "sending"}
        title={state === "sending" ? t("form_sending") : t("form_send")}
        aria-label={state === "sending" ? t("form_sending") : t("form_send")}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#0892b1] via-[#067490] to-[#055a70] px-7 text-sm font-semibold text-white shadow-xl shadow-brand/30 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {state === "sending" ? t("form_sending") : t("form_send")}<Send aria-hidden="true" className="size-4 flip" />
      </button>
      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{t("form_note")}</p>
      {state === "success" && <p role="status" className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-accent"><Check className="size-4 shrink-0" />{t("form_success")}</p>}
      {state === "error" && <p role="alert" className="mt-2.5 text-sm font-medium text-red-400">{t("form_error")}</p>}
    </form>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (store.get("site-lang") === "ar" ? "ar" : "en"))
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState<string>("design")
  const [playing, setPlaying] = useState<string | null>(null)
  const [gal, setGal] = useState<Record<string, Record<string, string>>>({})
  const [vid, setVid] = useState<Record<string, string>>({})
  const [loadingVid, setLoadingVid] = useState<string | null>(null)
  const galLoads = useRef<Record<string, boolean>>({})
  const [lightbox, setLightbox] = useState<{ src: string; cap: string } | null>(null)
  const [open, setOpen] = useState(-1)
  const [faq, setFaq] = useState(-1)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")

  const t = (k: string) => { const v = D[lang][k] ?? D.en[k]; return typeof v === "string" ? v : "" }

  /* Gallery media: lazy data-URI chunks, design when Work nears viewport,
     photo/posters on tab click, each video only on its play click. */
  const loadGallery = (tab: string) => {
    if (galLoads.current[tab]) return
    galLoads.current[tab] = true
    const p = tab === "design" ? import("@/data/gallery/design") : tab === "photo" ? import("@/data/gallery/photo") : import("@/data/gallery/video-posters")
    p.then((m) => setGal((s) => ({ ...s, [tab]: Object.values(m)[0] as Record<string, string> }))).catch(() => { galLoads.current[tab] = false })
  }
  const playVideo = (id: string) => {
    if (vid[id]) return setPlaying(id)
    setLoadingVid(id)
    const p = id === "buffet" ? import("@/data/gallery/video-buffet") : id === "coffee" ? import("@/data/gallery/video-coffee") : id === "flame" ? import("@/data/gallery/video-flame") : import("@/data/gallery/video-exterior")
    p.then((m) => { setVid((s) => ({ ...s, [id]: m.default })); setPlaying(id) }).catch(() => {}).finally(() => setLoadingVid(null))
  }
  useEffect(() => {
    const el = document.getElementById("work")
    if (!el || !("IntersectionObserver" in window)) return
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { loadGallery("design"); io.disconnect() } }, { rootMargin: "600px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const d = document.documentElement
    d.lang = lang; d.dir = lang === "ar" ? "rtl" : "ltr"; d.dataset.theme = theme
    document.title = t("doc_title")
    store.set("site-lang", lang)
  }, [lang, theme])
  useEffect(() => {
    const f = () => setScrolled(scrollY > 600)
    addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f)
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-40% 0px -55% 0px" },
    )
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  /* Scroll blur-up reveal, once per element. No reduced-motion gate
     (owner requirement, same as marquee/testimonials). */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    document.documentElement.classList.add("rv-on")
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )
    document.querySelectorAll(".rv:not(.rv-in)").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filter])

  const tstTrack = useRef<HTMLDivElement>(null)
  const tstOffset = useRef(0)
  const tstTarget = useRef<number | null>(null)
  const tstDrag = useRef<{ id: number; startX: number; startY: number; lastX: number; lastT: number; vel: number; moved: boolean; active: boolean } | null>(null)
  const tstMomentum = useRef(0)
  const tstSuppressClick = useRef(false)
  const tstPaused = useRef(false)
  useEffect(() => {
    const track = tstTrack.current
    if (!track) return
    // Always auto-move: no reduced-motion / fx gating (owner's explicit requirement)
    let raf = 0; let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now
      const half = (track.children[0] as HTMLElement | undefined)?.offsetWidth ?? 0
      if (tstDrag.current?.active) {
        // held by cursor/finger: track follows pointer 1:1 in the move handler
      } else if (tstTarget.current !== null) {
        const diff = tstTarget.current - tstOffset.current
        tstOffset.current += diff * Math.min(1, dt * 5)
        if (Math.abs(diff) < 0.5) { tstOffset.current = tstTarget.current; tstTarget.current = null }
      } else if (Math.abs(tstMomentum.current) > 20) {
        tstOffset.current += tstMomentum.current * dt
        tstMomentum.current *= Math.exp(-2.2 * dt)
      } else if (!tstPaused.current) {
        tstMomentum.current = 0
        tstOffset.current += 55 * dt
      }
      if (half > 0 && tstTarget.current === null) tstOffset.current = ((tstOffset.current % half) + half) % half
      const x = half > 0 ? -(tstOffset.current % half) : 0
      track.style.transform = `translateX(${x}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  const tstPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    tstDrag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastT: performance.now(), vel: 0, moved: false, active: true }
    tstTarget.current = null; tstMomentum.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.classList.add("tst-dragging")
  }
  const tstPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = tstDrag.current
    if (!d?.active || e.pointerId !== d.id) return
    const dxTotal = e.clientX - d.startX, dyTotal = e.clientY - d.startY
    if (!d.moved && Math.abs(dyTotal) > 10 && Math.abs(dyTotal) > Math.abs(dxTotal)) {
      d.active = false; e.currentTarget.classList.remove("tst-dragging")
      try { e.currentTarget.releasePointerCapture(e.pointerId) } catch { /* already released */ }
      return
    }
    const now = performance.now(), dt = Math.max((now - d.lastT) / 1000, 0.001)
    const dx = e.clientX - d.lastX
    if (Math.abs(dxTotal) > 4) d.moved = true
    tstOffset.current -= dx
    d.vel = 0.8 * d.vel + 0.2 * (-dx / dt)
    d.lastX = e.clientX; d.lastT = now
  }
  const tstPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = tstDrag.current
    e.currentTarget.classList.remove("tst-dragging")
    if (!d || e.pointerId !== d.id) return
    if (d.active && d.moved) {
      tstSuppressClick.current = true
      tstMomentum.current = Math.max(-1200, Math.min(1200, d.vel))
    }
    tstDrag.current = null
  }
  const tstShift = (dir: 1 | -1) => {
    const track = tstTrack.current
    if (!track) return
    const card = track.querySelector("figure") as HTMLElement | null
    const step = (card?.offsetWidth ?? 350) + 20
    tstTarget.current = (tstTarget.current ?? tstOffset.current) + dir * step
  }

  const ext = <span className="sr-only">{t("ext_new")}</span>

  const svcItem = (n: number) => {
    const i = n - 1
    const isOpen = open === i
    const Icon = SVC_ICONS[i]
    return <li key={n} className="rv border-b border-border" style={{ transitionDelay: `${i * 50}ms` }}>
      <h3><button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`svc${n}`} className="flex w-full items-center gap-3 py-3 text-start">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl transition", isOpen ? "bg-[#067490] text-white" : "bg-brand/15 text-accent")}><Icon className="size-5" /></span>
        <span className="font-display flex-1 text-base font-semibold sm:text-lg">{t(`svc${n}_title`)}</span>
        <span className="text-sm tabular-nums text-accent">0{n}</span>
        <Plus className={cn("size-5 shrink-0 text-accent transition-transform", isOpen && "rotate-45")} />
      </button></h3>
      <div id={`svc${n}`} role="region" inert={!isOpen} className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden"><div className="grid gap-3 pb-4 ps-12 text-sm">
          <p className="text-muted-foreground">{t(`svc${n}_desc`)}</p>
          <ul className="space-y-1.5 text-sm">{range(4).map((l) => <li key={l} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" />{t(`svc${n}_li${l}`)}</li>)}</ul>
        </div></div>
      </div>
    </li>
  }
  const faqItem = (n: number) => {
    const i = n - 1
    const isOpen = faq === i
    return <div key={n} className="rv border-b border-border" style={{ transitionDelay: `${i * 50}ms` }}>
      <h3><button type="button" onClick={() => setFaq(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq${n}`} className="flex w-full items-center gap-3 py-3 text-start">
        <span className="text-sm tabular-nums text-accent">0{n}</span>
        <span className="font-display flex-1 text-base font-semibold sm:text-lg">{t(`faq${n}_q`)}</span>
        <Plus className={cn("size-5 shrink-0 text-accent transition-transform", isOpen && "rotate-45")} />
      </button></h3>
      <div id={`faq${n}`} role="region" inert={!isOpen} className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden"><p className="pb-4 ps-8 text-sm leading-relaxed text-muted-foreground">{t(`faq${n}_a`)}</p></div>
      </div>
    </div>
  }
  const btn = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">{t("skip")}</a>
      <ScrollProgress />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
        <div className="flex h-14 w-full max-w-[1120px] items-center justify-between gap-2 rounded-full border border-border bg-background px-3 sm:gap-4 sm:px-5 shadow-2xl shadow-black/20">
          <a href="#hero" className="font-display shrink-0 text-base font-extrabold sm:text-lg" aria-label="NEDLSALAH">NEDL<span className="text-accent">SALAH</span></a>
          <nav aria-label={t("aria_main")} className="hidden lg:block"><ul className="flex gap-1">
            {NAV.map(([id, k]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={cn("inline-flex min-h-11 items-center rounded-full px-3 py-1.5 text-sm font-medium transition hover:bg-brand/20 hover:text-foreground", active === id ? "bg-brand/25 text-foreground" : "text-muted-foreground")}>{t(k)}</a></li>)}
          </ul></nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label={t("aria_lang")} className="min-h-11 rounded-full px-2 py-1.5 text-xs sm:px-3 font-semibold tracking-wider hover:bg-brand/20">
              <span className={lang === "en" ? "text-accent" : "opacity-50"}>EN</span> / <span className={lang === "ar" ? "text-accent" : "opacity-50"}>AR</span>
            </button>
            <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t(theme === "dark" ? "aria_light" : "aria_dark")} className="grid size-11 place-items-center rounded-full text-accent hover:bg-brand/20">
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={t(menu ? "aria_menu_close" : "aria_menu_open")} className="grid size-11 place-items-center rounded-full text-accent hover:bg-brand/20 lg:hidden">
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" inert={!menu} aria-hidden={!menu} className={cn("fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-background px-8 transition lg:hidden", menu ? "opacity-100" : "pointer-events-none opacity-0")}>
        {NAV.map(([id, k], i) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="font-display flex items-baseline gap-4 py-2 text-4xl font-bold"><span className="text-sm text-accent">0{i + 1}</span>{t(k)}</a>)}
        <a href={wa(t)} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#067490] px-6 text-base font-semibold text-white">{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" />{ext}</a>
        <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex min-h-11 items-center text-muted-foreground">{EMAIL}</a>
      </div>

      <main id="main">
        {/* HERO, centered text only, exactly 100svh, no image/orb/visual */}
        <section id="hero" className="relative flex h-svh flex-col items-center justify-center overflow-x-clip px-5 pt-16 sm:px-8">
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 size-[min(720px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70" />
          <div className="relative mx-auto w-full max-w-3xl text-center">
              <div className="hero-rv">
                <div className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm">
                  <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-accent" /></span>
                  <span>{t("hero_badge")}</span>
                </div>
              </div>
              <h1 key={lang} style={{ "--d": "80ms" } as CSSProperties} className="hero-rv font-display text-[clamp(2.6rem,min(10vw,13vh),6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                <span className="inline">{t("hero_h1").split(" ").slice(0, -1).join(" ") + " "}</span>
                <span className="inline text-accent">{t("hero_h1").split(" ").slice(-1)[0]}</span>
              </h1>
              <div className="hero-rv" style={{ "--d": "160ms" } as CSSProperties}>
                <p className="mx-auto mt-5 max-w-2xl text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-lg">{t("hero_lead")}</p>
              </div>
              <div className="hero-rv" style={{ "--d": "240ms" } as CSSProperties}>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                  <a href={wa(t)} target="_blank" rel="noopener noreferrer" className="transition-transform hover:-translate-y-0.5"><span className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#0892b1] via-[#067490] to-[#055a70] text-white h-13 px-8 text-sm font-semibold shadow-xl shadow-brand/30 ">{t("hero_cta_services")}<ArrowUpRight className="ms-2 size-4 flip" />{ext}</span></a>
                  <a href="#work" className="group inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent">{t("hero_cta_contact")}<ArrowUpRight className="size-4 flip transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" /></a>
                </div>
              </div>
              <div className="hero-rv" style={{ "--d": "320ms" } as CSSProperties}>
                <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-muted-foreground">
                  {["trust1", "trust2", "trust3"].map((k, i) => <li key={k} className="flex items-center gap-3">{i > 0 && <span className="size-1 rounded-full bg-accent" aria-hidden="true" />}{t(k)}</li>)}
                </ul>
              </div>
          </div>
        </section>
        <div dir="ltr" className="mq-viewport border-y border-border bg-surface/50 py-3" aria-hidden="true">
          <div className="mq-track" style={{ "--mq-duration": "22s" } as CSSProperties}>
            {[0, 1].map((half) => (
              <div key={half} className="mq-half gap-10 pe-10">
                {range(7).map((n) => <span key={n} className="font-display flex items-center gap-10 text-base font-semibold text-foreground/60 sm:text-lg">{t(`marq${n}`)}<span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-accent" /></span>)}
              </div>
            ))}
          </div>
        </div>

        {/* WORK, in-site galleries: design, photography, video */}
        <Section id="work" alt>
          <Eyebrow n="01">{t("work_eyebrow")}</Eyebrow>
          <Heading text={t("work_title")} />
          <R d={120}><p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{t("work_desc")}</p></R>
          <div role="group" aria-label={t("aria_filter")} className="rv mt-5 flex flex-wrap gap-2" style={{ transitionDelay: "140ms" }}>
            {FILTERS.map(([f, k]) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => { setFilter(f); setPlaying(null); loadGallery(f) }} className={cn("min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5", filter === f ? "border-transparent bg-[#067490] text-white" : "border-border hover:bg-brand/15")}>{t(k)}</button>)}
          </div>
          {filter === "design" && (
            <div key="design" className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              {DESIGN_WORK.map((id, i) => (
                <figure key={id} className="rv" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                  <button type="button" disabled={!gal.design} onClick={() => gal.design && setLightbox({ src: gal.design[id], cap: t(`gal_d${i + 1}`) })} className="group block w-full overflow-hidden rounded-3xl border border-border transition duration-300 hover:-translate-y-1 hover:border-accent/50" aria-label={t(`gal_d${i + 1}`)} aria-busy={!gal.design}>
                    {gal.design ? <img src={gal.design[id]} alt={t(`gal_d${i + 1}`)} decoding="async" width={720} height={563} className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105" /> : <span className="block aspect-[4/3] w-full animate-pulse bg-surface" aria-hidden="true" />}
                  </button>
                  <figcaption className="mt-2 text-sm font-medium">{t(`gal_d${i + 1}`)}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {filter === "photo" && (
            <div key="photo" className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {PHOTO_WORK.map((n, i) => (
                <figure key={n} className="rv" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
                  <button type="button" disabled={!gal.photo} onClick={() => gal.photo && setLightbox({ src: gal.photo[n], cap: t("gal_photo_cap") })} className="group block w-full overflow-hidden rounded-3xl border border-border transition duration-300 hover:-translate-y-1 hover:border-accent/50" aria-label={t("gal_photo_cap")} aria-busy={!gal.photo}>
                    {gal.photo ? <img src={gal.photo[n]} alt={t("gal_photo_cap")} decoding="async" width={800} height={601} className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105" /> : <span className="block aspect-[4/3] w-full animate-pulse bg-surface" aria-hidden="true" />}
                  </button>
                </figure>
              ))}
            </div>
          )}
          {filter === "video" && (
            <div key="video" className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {VIDEO_WORK.map((v, i) => (
                <figure key={v.id} className="rv" style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="overflow-hidden rounded-3xl border border-border bg-black transition duration-300 hover:-translate-y-1 hover:border-accent/50">
                    {playing === v.id && vid[v.id] ? (
                      <video src={vid[v.id]} poster={gal.video?.[v.id]} controls autoPlay playsInline preload="none" className="aspect-[9/16] w-full object-cover" />
                    ) : (
                      <button type="button" disabled={!gal.video || loadingVid === v.id} onClick={() => playVideo(v.id)} className="group relative block w-full" aria-label={`${t("gal_play")}: ${t(`gal_v${i + 1}`)}`} aria-busy={!gal.video || loadingVid === v.id}>
                        {gal.video ? <img src={gal.video[v.id]} alt={t(`gal_v${i + 1}`)} decoding="async" width={360} height={640} className="aspect-[9/16] w-full object-cover transition duration-300 group-hover:scale-105" /> : <span className="block aspect-[9/16] w-full animate-pulse bg-surface" aria-hidden="true" />}
                        <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/35">
                          <span className={cn("grid size-14 place-items-center rounded-full bg-[#067490] text-white shadow-xl shadow-black/40 transition group-hover:scale-110", loadingVid === v.id && "animate-pulse")}><Play className="ms-0.5 size-6" fill="currentColor" aria-hidden="true" /></span>
                        </span>
                        <span className="absolute bottom-3 end-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">{v.dur}</span>
                      </button>
                    )}
                  </div>
                  <figcaption className="mt-2 text-sm font-medium">{t(`gal_v${i + 1}`)}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {lightbox && (
            <div role="dialog" aria-modal="true" aria-label={lightbox.cap} className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-5" onClick={() => setLightbox(null)}>
              <figure className="max-h-full" onClick={(e) => e.stopPropagation()}>
                <img src={lightbox.src} alt={lightbox.cap} className="max-h-[82svh] w-auto rounded-2xl object-contain" />
                <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm font-medium text-white">{lightbox.cap}
                  <button type="button" onClick={() => setLightbox(null)} aria-label={t("gal_close")} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/10"><X className="size-5" aria-hidden="true" /></button>
                </figcaption>
              </figure>
            </div>
          )}
        </Section>

        {/* SERVICES, compact header + two-column accordion */}
        <Section id="services">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Eyebrow n="02">{t("svc_eyebrow")}</Eyebrow>
              <Heading text={t("svc_title")} />
              <R d={120}><p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{t("svc_desc")}</p></R>
            </div>
            <R d={160}><div className="flex flex-wrap items-center gap-3 pb-0.5">
              <a href={wa(t)} target="_blank" rel="noopener noreferrer" className={cn(btn, "bg-[#067490] text-white hover:opacity-90")}>{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" />{ext}</a>
            </div></R>
          </div>
          <div className="mt-7 grid items-start border-t border-border lg:grid-cols-2 lg:gap-x-12">
            {[range(3), [4, 5, 6]].map((col, ci) => <ol key={ci}>{col.map(svcItem)}</ol>)}
          </div>
          <R d={100}><h3 className="font-display mt-9 text-xl font-semibold sm:text-2xl">{t("eng_title")}</h3></R>
          <div className="mt-4 grid auto-rows-fr items-stretch gap-4 sm:gap-5 lg:grid-cols-3">
            {range(3).map((n, i) => (
              <R key={n} className="h-full" d={i * 70}><div className="flex h-full flex-col rounded-3xl border border-border bg-surface/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50">
                <h4 className="font-display text-lg font-semibold">{t(`eng${n}_title`)}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`eng${n}_desc`)}</p>
                <ul className="mt-3 space-y-1.5 text-sm">{range(3).map((l) => <li key={l} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" />{t(`eng${n}_li${l}`)}</li>)}</ul>
              </div></R>
            ))}
          </div>
          <R d={160}><p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t("eng_note")}</p></R>
        </Section>

        {/* WHY, bento */}
        <Section id="why">
          <Eyebrow n="03">{t("why_eyebrow")}</Eyebrow>
          <Heading text={t("why_title")} />
          <R d={120}><p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{t("why_desc")}</p></R>
          <ul className="mt-7 grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {range(4).map((n, i) => {
              const Icon = WHY_ICONS[i]
              return <li key={n} className="h-full">
                <R className="h-full" d={i * 70}><div className="h-full rounded-3xl transition-transform duration-300 hover:-translate-y-1 overflow-hidden border border-border bg-surface/60 hover:border-accent/50"><div className="flex h-full flex-col p-4 sm:p-5">
                  <span className="grid size-9 place-items-center rounded-xl bg-brand/15 text-accent"><Icon className="size-5" /></span>
                  <h3 className="font-display mt-2.5 text-base font-semibold leading-snug sm:mt-3.5 sm:text-xl">{t(`why${n}_title`)}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm">{t(`why${n}_desc`)}</p>
                </div></div></R>
              </li>
            })}
          </ul>
        </Section>

        {/* ABOUT, logo clean, no icon over it */}
        <Section id="about" alt>
          <div className="grid items-center gap-5 lg:grid-cols-[.5fr_1.5fr] lg:gap-8">
            <R><div className="relative overflow-hidden rounded-3xl border border-border bg-[#100f14] transition-transform duration-300 hover:scale-[1.01]">
              <picture><source type="image/webp" srcSet={`${import.meta.env.BASE_URL}img/me-640.webp 640w, ${import.meta.env.BASE_URL}img/me-1100.webp 1100w`} sizes="(min-width:1024px) 34vw, 100vw" /><img src={`${import.meta.env.BASE_URL}img/me.jpg`} alt={t("about_alt")} loading="lazy" decoding="async" fetchPriority="low" width={1100} height={1100} className="mx-auto aspect-[4/3] max-h-64 w-full object-contain lg:max-h-none" /></picture>
            </div></R>
            <div>
              <Eyebrow n="04">{t("about_eyebrow")}</Eyebrow>
              <Heading text={t("about_title")} />
              <R d={120}><p className="mt-3 text-base leading-relaxed sm:text-lg">{t("about_p1")}</p></R>
              <R d={180}><p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t("about_p2")}</p></R>
              <R d={220}><ul className="mt-4 space-y-2 text-sm">{range(3).map((n) => <li key={n} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" />{t(`about_c${n}`)}</li>)}</ul></R>
            </div>
          </div>
        </Section>

        {/* PROCESS, route cards */}
        <Section id="process">
          <Eyebrow n="05">{t("proc_eyebrow")}</Eyebrow>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            <Heading text={t("proc_title")} />
            <R d={120}><p className="pb-0.5 text-[15px] leading-relaxed text-muted-foreground">{t("proc_desc")}</p></R>
          </div>
          <ol className="relative mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            <span aria-hidden="true" className="route-line absolute inset-x-6 top-7 hidden lg:block" />
            {range(4).map((n) => <li key={n} className="relative h-full"><R className="h-full" d={(n - 1) * 70}><div className="h-full rounded-3xl border border-border bg-background/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50">
              <span className="relative z-10 grid size-9 place-items-center rounded-full bg-brand font-display text-lg font-bold text-white shadow-lg shadow-brand/40">{n}</span>
              <h3 className="font-display mt-2.5 text-lg font-semibold">{t(`proc${n}_title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`proc${n}_desc`)}</p>
            </div></R></li>)}
          </ol>
        </Section>

        {/* SKILLS + CERTIFICATIONS, one section */}
        <Section id="skills">
          <Eyebrow n="06">{t("skills_eyebrow")}</Eyebrow>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            <Heading text={t("skills_title")} />
            <R d={120}><p className="pb-0.5 text-[15px] leading-relaxed text-muted-foreground">{t("skills_desc")}</p></R>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map(([k, items], si) => (
              <R className="h-full" d={si * 60}><div className="h-full rounded-3xl border border-border bg-background/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50">
                {(() => { const SkillIcon = SKILL_ICONS[k] ?? Target; return <h3 className="flex items-center gap-2 font-semibold"><SkillIcon className="size-5 text-accent" />{t(k)}</h3> })()}
                <ul className="mt-2.5 flex flex-wrap gap-1.5">{items.map((s) => <li key={s} className="rounded-full border border-border bg-surface/70 px-3 py-1 text-[13px] transition hover:border-accent/60 hover:text-accent">{s}</li>)}</ul>
              </div></R>
            ))}
          </div>
          <div id="certifications" className="rv mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Award className="size-4 text-accent" />{t("certs_title")}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {CERTS.map((prov, i) => <li key={prov} className="rounded-full border border-border bg-surface/70 px-3 py-1 text-[13px]">{t(`cert${i + 1}_title`)} <span className="text-muted-foreground">· {prov}</span></li>)}
            </ul>
          </div>
        </Section>

        {/* TESTIMONIALS */}
        <Section id="testimonials">
          <Eyebrow n="07">{t("tst_eyebrow")}</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading text={t("tst_title")} />
            <div className="flex gap-2 pb-1">
              <button type="button" onClick={() => tstShift(-1)} aria-label={t("tst_prev")} className="grid size-11 place-items-center rounded-full border border-accent/50 text-accent transition hover:bg-brand/20">{lang === "ar" ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}</button>
              <button type="button" onClick={() => tstShift(1)} aria-label={t("tst_next")} className="grid size-11 place-items-center rounded-full border border-accent/50 text-accent transition hover:bg-brand/20">{lang === "ar" ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}</button>
            </div>
          </div>
          <R><div dir="ltr" className="tst-viewport relative mt-4 overflow-hidden py-1" onMouseEnter={() => { tstPaused.current = true }} onMouseLeave={() => { tstPaused.current = false }} onFocus={() => { tstPaused.current = true }} onBlur={() => { tstPaused.current = false }} onPointerDown={tstPointerDown} onPointerMove={tstPointerMove} onPointerUp={tstPointerEnd} onPointerCancel={tstPointerEnd} onClickCapture={(e) => { if (tstSuppressClick.current) { e.preventDefault(); e.stopPropagation(); tstSuppressClick.current = false } }} onDragStart={(e) => e.preventDefault()}>
            <div ref={tstTrack} className="tst-track">
              {[0, 1].map((half) => (
                <div key={half} aria-hidden={half === 1} className="flex shrink-0 gap-4 pe-4">
                  {range(4).map((n) => (
                    <figure key={n} dir={lang === "ar" ? "rtl" : "ltr"} className="relative w-[82vw] max-w-[290px] shrink-0 overflow-hidden rounded-3xl border border-accent/40 bg-background/60 p-3.5 text-start sm:w-[330px] sm:max-w-none">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">{t(`tst${n}_label`)}</span>
                      <blockquote className="mt-2 text-[15px] leading-relaxed">“{t(`tst${n}_q`)}”</blockquote>
                      <figcaption className="mt-2 text-xs text-muted-foreground">{t(`tst${n}_role`)}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-20 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-20 bg-gradient-to-l from-background to-transparent" />
          </div></R>
        </Section>

        {/* FAQ, compact header + two-column accordion */}
        <Section id="faq" alt>
          <Eyebrow n="08">{t("faq_eyebrow")}</Eyebrow>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            <Heading text={t("faq_title")} />
            <R d={120}><p className="pb-0.5 text-[15px] leading-relaxed text-muted-foreground">{t("faq_desc")}</p></R>
          </div>
          <div className="mt-7 grid items-start border-t border-border lg:grid-cols-2 lg:gap-x-12">
            {[range(4), [5, 6, 7, 8]].map((col, ci) => <div key={ci}>{col.map(faqItem)}</div>)}
          </div>
        </Section>

        {/* CONTACT, copy left, details right */}
        <Section id="contact">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/70 px-6 py-8 sm:px-10 sm:py-10">
            <div className="hero-glow pointer-events-none absolute inset-x-0 -top-24 mx-auto size-[420px] rounded-full" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div className="text-center lg:text-start">
                <Eyebrow n="09">{t("contact_eyebrow")}</Eyebrow>
                <Heading text={t("cta_title")} />
                <R d={120}><p className="mx-auto mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground lg:mx-0">{t("cta_desc")}</p></R>
                <R d={180}><a href={wa(t)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block transition-transform hover:-translate-y-0.5"><span className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#0892b1] via-[#067490] to-[#055a70] text-white h-11 px-7 text-sm font-semibold shadow-xl shadow-brand/30 ">{t("cta_btn")}</span></a></R>
                <R d={220}><p className="mt-6 text-sm text-muted-foreground"><a href={`mailto:${EMAIL}`} className="font-medium text-foreground hover:text-accent">{EMAIL}</a><span aria-hidden="true"> · </span>{t("skill_langs")}<span aria-hidden="true"> · </span>{t("exp_loc1")}</p></R>
              </div>
              <R d={140}><ContactForm t={t} /></R>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-7">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2.5 px-5 text-sm text-muted-foreground sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="#hero" className="font-display text-lg font-extrabold text-foreground">NEDL<span className="text-accent">SALAH</span></a>
            <p>{t("footer_copy")}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className="hover:text-foreground" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </footer>
      <a href={wa(t)} target="_blank" rel="noopener noreferrer" aria-label={lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"} className="wa-glow fixed bottom-6 left-6 z-40 grid size-11 shadow-lg place-items-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-110 focus-visible:scale-110">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg><span className="sr-only">{t("ext_new")}</span>
      </a>
      <a href="#hero" aria-label={t("aria_top")} title={t("aria_top")} className={cn("fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full border border-border bg-surface text-accent shadow-lg transition", scrolled ? "visible opacity-100" : "pointer-events-none invisible opacity-0")}><ArrowUp className="size-5" strokeWidth={2.5} aria-hidden="true" /></a>
    </>
  )
}
