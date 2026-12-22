import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowLeft, ArrowUp, ArrowUpRight, Award, Camera, Check, ChevronLeft, ChevronRight, Clapperboard,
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
const DESIGN_WORK = ["beni-mellal", "food-social", "bonita", "social-vol1", "flyers", "seafood", "ns-branding", "social-media"] as const
const PHOTO_WORK = Array.from({ length: 35 }, (_, i) => i + 1)
const VIDEO_WORK = [{ id: "v01", dur: "0:25" }, { id: "v02", dur: "0:19" }, { id: "v03", dur: "0:38" }, { id: "v04", dur: "0:26" }, { id: "v05", dur: "1:17" }, { id: "v06", dur: "0:29" }, { id: "v07", dur: "0:14" }, { id: "v08", dur: "0:51" }, { id: "v09", dur: "0:15" }, { id: "v10", dur: "0:21" }, { id: "v11", dur: "0:09" }, { id: "v12", dur: "0:21" }, { id: "v13", dur: "0:13" }, { id: "v14", dur: "0:27" }, { id: "v15", dur: "0:38" }, { id: "v16", dur: "0:08" }, { id: "v17", dur: "0:05" }, { id: "v18", dur: "0:56" }, { id: "v19", dur: "0:32" }, { id: "v20", dur: "0:09" }, { id: "v21", dur: "1:00" }, { id: "v22", dur: "0:37" }, { id: "v23", dur: "0:54" }, { id: "v24", dur: "0:45" }, { id: "v25", dur: "0:37" }, { id: "v26", dur: "0:18" }, { id: "v27", dur: "0:58" }, { id: "v28", dur: "0:19" }, { id: "v29", dur: "0:40" }, { id: "v30", dur: "0:58" }, { id: "v31", dur: "0:37" }, { id: "v32", dur: "0:23" }, { id: "v33", dur: "0:22" }, { id: "v34", dur: "0:53" }, { id: "v35", dur: "0:25" }, { id: "v36", dur: "0:39" }, { id: "v37", dur: "0:37" }, { id: "v38", dur: "0:57" }, { id: "v39", dur: "0:37" }, { id: "v40", dur: "0:49" }, { id: "v41", dur: "0:41" }, { id: "v42", dur: "0:19" }, { id: "v43", dur: "0:22" }, { id: "v44", dur: "0:23" }, { id: "v45", dur: "1:30" }, { id: "v46", dur: "0:58" }] as const
const parseRoute = () => {
  const h = location.hash
  const m = h.match(/^#\/work(?:\/(design|photo|video)(?:\/([a-z0-9-]+))?)?$/)
  return m ? { page: "work" as const, cat: (m[1] ?? "design") as string, project: m[2] && (DESIGN_WORK as readonly string[]).includes(m[2]) ? m[2] : null } : { page: "home" as const, cat: "design", project: null as string | null }
}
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

/* Project detail image: blurred cover placeholder with pulse, then the
   sharp image fades in from blur so chunk arrivals never pop. */
function DetailImg({ src, cover, alt, label, delay, onClick }: { src: string; cover?: string; alt: string; label: string; delay: number; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false)
  return <button type="button" onClick={onClick} aria-label={label} className="work-frame group relative mb-5 block min-h-44 w-full break-inside-avoid overflow-hidden rounded-lg bg-surface sm:mb-6">
    {cover && !loaded && <img src={cover} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 animate-pulse object-cover opacity-70 blur-2xl" />}
    {!loaded && <span aria-hidden="true" className="absolute inset-0 animate-pulse bg-brand/10" />}
    <img src={src} alt={alt} loading="lazy" decoding="async" ref={(el) => { if (el?.complete && el.naturalWidth > 0) setLoaded(true) }} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} style={{ transitionDelay: `${delay}ms` }} className={cn("relative w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out group-hover:scale-[1.015]", loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.03] opacity-0 blur-xl")} />
  </button>
}

/* Work grid image (design cover, photo, video poster): pulsing blurred
   placeholder first, then the sharp image fades in from blur. */
function GridImg({ src, alt, width, height, aspect, delay = 0 }: { src?: string; alt: string; width: number; height: number; aspect: string; delay?: number }) {
  const [loaded, setLoaded] = useState(false)
  const marked = useRef(false)
  useEffect(() => { marked.current = false; setLoaded(false) }, [src])
  /* Defer past first paint so data-URI images still fade in from blur. */
  const markLoaded = () => { if (!marked.current) { marked.current = true; requestAnimationFrame(() => requestAnimationFrame(() => setLoaded(true))) } }
  if (!src) return <span className={cn("relative block w-full animate-pulse overflow-hidden bg-surface", aspect)} aria-hidden="true"><span className="absolute inset-0 animate-pulse bg-gradient-to-br from-brand/25 via-brand/10 to-transparent" /></span>
  return <span className={cn("relative block w-full overflow-hidden bg-surface", aspect)}>
    {!loaded && <img src={src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 animate-pulse object-cover opacity-70 blur-2xl" />}
    {!loaded && <span aria-hidden="true" className="absolute inset-0 animate-pulse bg-brand/10" />}
    <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} ref={(el) => { if (el?.complete && el.naturalWidth > 0) markLoaded() }} onLoad={markLoaded} onError={markLoaded} style={{ transitionDelay: `${delay}ms` }} className={cn("absolute inset-0 h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out group-hover:scale-[1.03]", loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.03] opacity-0 blur-xl")} />
  </span>
}

function Heading({ text, className }: { text: string; className?: string }) {
  const plain = text.replace(/<\/?span>/g, "")
  return <div className="rv" style={{ transitionDelay: "60ms" }}><h2 className={cn("font-display text-4xl font-extrabold leading-[.98] sm:text-6xl", className)}>{plain}</h2></div>
}
const Section = ({ id, alt, children }: { id: string; alt?: boolean; children: ReactNode }) => (
  <section id={id} className={cn("relative scroll-mt-24 overflow-hidden py-14 sm:py-20 lg:py-24", alt && "")}><div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">{children}</div></section>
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


/* Count-up for work totals 8/35/46: once on view, rAF, no library. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(to)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setVal(to); return }
    let raf = 0
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return
      io.disconnect(); const t0 = performance.now()
      const tick = (now: number) => { const k = Math.min(1, (now - t0) / 900); setVal(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick) }
      setVal(0); raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref} className="tabular-nums">{val}</span>
}

/* Process line draws itself with scroll: SVG stroke only, no library. */
function ProcessLine() {
  const ref = useRef<SVGPathElement>(null)
  useEffect(() => {
    const path = ref.current; if (!path) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { path.style.strokeDashoffset = "0"; return }
    let raf = 0
    const update = () => { raf = 0; const r = path.ownerSVGElement?.getBoundingClientRect(); if (!r) return; const k = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / Math.max(1, r.height + innerHeight * 0.35))); path.style.strokeDashoffset = String(100 - k * 100) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update(); addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll)
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [])
  return <svg aria-hidden="true" className="pointer-events-none absolute -top-3 left-0 h-3 w-full overflow-visible" viewBox="0 0 100 4" preserveAspectRatio="none"><path ref={ref} d="M0 2 H100" pathLength={100} fill="none" stroke="var(--accent)" strokeWidth={1.5} strokeLinecap="round" strokeDasharray={100} strokeDashoffset={100} vectorEffect="non-scaling-stroke" /></svg>
}

/* Compact contact form -> Web3Forms (fetch JSON, no library).
   Honeypot "botcheck" field for spam; native required/type validation. */
function ContactForm({ t }: { t: (k: string) => string }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const field = "min-h-11 w-full rounded-md border border-border bg-background/60 px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-[border-color,box-shadow] duration-200 ease-out focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
  const label = "mb-1.5 block text-[13px] font-medium text-muted-foreground"
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "sending") return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (data.botcheck) { setState("success"); form.reset(); return }
    setState("sending")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", credentials: "omit", referrerPolicy: "strict-origin-when-cross-origin",
        signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New website enquiry: ${String(data.service || "General").replace(/[\r\n]/g, " ").slice(0, 80)}`,
          from_name: "NEDLSALAH Website",
          name: String(data.name || "").slice(0, 100),
          email: String(data.email || "").slice(0, 254),
          phone: String(data.phone || "").slice(0, 32),
          service: String(data.service || "").slice(0, 80),
          budget: String(data.budget || "").slice(0, 80),
          call_time: String(data.call_time || "").slice(0, 40),
          message: String(data.message || "").slice(0, 2000),
          botcheck: Boolean(data.botcheck),
        }),
      })
      const json = await res.json().catch(() => null)
      if (res.ok && json?.success) { setState("success"); form.reset() }
      else setState("error")
    } catch { setState("error") }
  }
  const sendWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form
    if (!form || !form.reportValidity()) return
    const data = Object.fromEntries(new FormData(form).entries())
    const lines = [t("wa_form_intro")]
    if (data.service) lines.push(`${t("wa_form_service")} ${data.service}`)
    if (data.budget) lines.push(`${t("wa_form_budget")} ${data.budget}`)
    if (data.call_time) lines.push(`${t("wa_form_call")} ${String(data.call_time).replace("T", " ")}`)
    if (data.message) lines.push(String(data.message))
    window.open(`${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer")
  }
  return (
    <form onSubmit={submit} className="text-start" aria-describedby="form-note" aria-busy={state === "sending"}>
      <p className="font-display text-base font-semibold">{t("form_title")}</p>
      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>{t("form_name")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-name" name="name" required aria-required="true" enterKeyHint="next" maxLength={100} autoComplete="name" placeholder={t("form_name_ph")} className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>{t("form_email")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-email" name="email" type="email" required aria-required="true" enterKeyHint="next" maxLength={254} autoComplete="email" spellCheck={false} dir="ltr" placeholder={t("form_email_ph")} className={cn(field, "text-start")} />
        </div>
      </div>
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className={label}>{t("form_phone")} <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="cf-phone" name="phone" type="tel" required aria-required="true" enterKeyHint="next" minLength={7} maxLength={32} autoComplete="tel" inputMode="tel" dir="ltr" placeholder={t("form_phone_ph")} className={cn(field, "text-start")} />
        </div>
        <div>
          <label htmlFor="cf-service" className={label}>{t("form_service")} <span aria-hidden="true" className="text-accent">*</span></label>
          <select id="cf-service" name="service" required aria-required="true" defaultValue="" className={field}>
            <option value="" disabled>{t("form_service_ph")}</option>
            {range(6).map((n) => <option key={n} value={t(`svc${n}_title`)}>{t(`svc${n}_title`)}</option>)}
            <option value={t("form_other")}>{t("form_other")}</option>
          </select>
        </div>
      </div>
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-budget" className={label}>{t("form_budget")} <span aria-hidden="true" className="text-accent">*</span></label>
          <select id="cf-budget" name="budget" required aria-required="true" defaultValue="" className={field}>
            <option value="" disabled>{t("form_budget_ph")}</option>
            {range(5).map((n) => <option key={n} value={t(`form_budget${n}`)}>{t(`form_budget${n}`)}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-call" className={label}>{t("form_call")}</label>
          <input id="cf-call" name="call_time" type="datetime-local" className={field} />
        </div>
      </div>
      <div className="mt-3.5">
        <label htmlFor="cf-message" className={label}>{t("form_message")} <span aria-hidden="true" className="text-accent">*</span></label>
        <textarea id="cf-message" name="message" required aria-required="true" enterKeyHint="send" maxLength={2000} rows={3} placeholder={t("form_message_ph")} className={cn(field, "resize-none")} />
      </div>
      {/* Honeypot: hidden from people, bots fill it and get rejected */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="mt-4 flex flex-wrap gap-3">
      <button type="submit" disabled={state === "sending"}
        title={state === "sending" ? t("form_sending") : t("form_send")}
        aria-label={state === "sending" ? t("form_sending") : t("form_send")}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#0892b1] via-[#067490] to-[#055a70] px-7 text-sm font-semibold text-white shadow-xl shadow-brand/30 transition-[transform,box-shadow,opacity] duration-200 ease-out hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {state === "sending" ? t("form_sending") : t("form_send")}<Send aria-hidden="true" className="size-4 flip" />
      </button>
      <button type="button" disabled={state === "sending"} onClick={sendWhatsApp}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/60 px-7 text-sm font-semibold text-foreground transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#25D366]/10 sm:w-auto">
        {t("form_wa_send")}<ArrowUpRight aria-hidden="true" className="size-4 flip" />
      </button>
      </div>
      <p id="form-note" className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{t("form_note")}</p>
      <div aria-live="polite" aria-atomic="true">{state === "success" && <p role="status" className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-accent"><Check className="size-4 shrink-0" />{t("form_success")}</p>}
      {state === "error" && <p role="alert" className="mt-2.5 text-sm font-medium text-red-600 dark:text-red-400">{t("form_error")}</p>}</div>
    </form>
  )
}

const VIDEO_LOADERS: Record<string, () => Promise<{ default: string }>> = { v01: () => import("@/data/gallery/video-v01"), v02: () => import("@/data/gallery/video-v02"), v03: () => import("@/data/gallery/video-v03"), v04: () => import("@/data/gallery/video-v04"), v05: () => import("@/data/gallery/video-v05"), v06: () => import("@/data/gallery/video-v06"), v07: () => import("@/data/gallery/video-v07"), v08: () => import("@/data/gallery/video-v08"), v09: () => import("@/data/gallery/video-v09"), v10: () => import("@/data/gallery/video-v10"), v11: () => import("@/data/gallery/video-v11"), v12: () => import("@/data/gallery/video-v12"), v13: () => import("@/data/gallery/video-v13"), v14: () => import("@/data/gallery/video-v14"), v15: () => import("@/data/gallery/video-v15"), v16: () => import("@/data/gallery/video-v16"), v17: () => import("@/data/gallery/video-v17"), v18: () => import("@/data/gallery/video-v18"), v19: () => import("@/data/gallery/video-v19"), v20: () => import("@/data/gallery/video-v20"), v21: () => import("@/data/gallery/video-v21"), v22: () => import("@/data/gallery/video-v22"), v23: () => import("@/data/gallery/video-v23"), v24: () => import("@/data/gallery/video-v24"), v25: () => import("@/data/gallery/video-v25"), v26: () => import("@/data/gallery/video-v26"), v27: () => import("@/data/gallery/video-v27"), v28: () => import("@/data/gallery/video-v28"), v29: () => import("@/data/gallery/video-v29"), v30: () => import("@/data/gallery/video-v30"), v31: () => import("@/data/gallery/video-v31"), v32: () => import("@/data/gallery/video-v32"), v33: () => import("@/data/gallery/video-v33"), v34: () => import("@/data/gallery/video-v34"), v35: () => import("@/data/gallery/video-v35"), v36: () => import("@/data/gallery/video-v36"), v37: () => import("@/data/gallery/video-v37"), v38: () => import("@/data/gallery/video-v38"), v39: () => import("@/data/gallery/video-v39"), v40: () => import("@/data/gallery/video-v40"), v41: () => import("@/data/gallery/video-v41"), v42: () => import("@/data/gallery/video-v42"), v43: () => import("@/data/gallery/video-v43"), v44: () => import("@/data/gallery/video-v44"), v45: () => import("@/data/gallery/video-v45"), v46: () => import("@/data/gallery/video-v46") }

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { const q = new URLSearchParams(location.search).get("lang"); return q === "ar" || q === "en" ? q : store.get("site-lang") === "ar" ? "ar" : "en" })
  const [theme, setTheme] = useState<"dark" | "light">(() => store.get("site-theme") === "light" ? "light" : "dark")
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState<string>("design")
  const [route, setRoute] = useState(parseRoute)
  const [projImgs, setProjImgs] = useState<Record<string, string[]>>({})
  const [playing, setPlaying] = useState<string | null>(null)
  const [gal, setGal] = useState<Record<string, Record<string, string>>>({})
  const [vid, setVid] = useState<Record<string, string>>({})
  const [loadingVid, setLoadingVid] = useState<string | null>(null)
  const galLoads = useRef<Record<string, boolean>>({})
  const photoAllRef = useRef<Record<string, string>>({})
  const [lightbox, setLightbox] = useState<{ items: { src: string; thumb?: string }[]; index: number; loading?: boolean; photos?: number[] } | null>(null)
  const [shown, setShown] = useState(12)
  const [open, setOpen] = useState(-1)
  const [faq, setFaq] = useState(-1)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const returnFocus = useRef<HTMLElement | null>(null)
  const lightboxTouch = useRef<number | null>(null)
  const tstVisible = useRef(true)

  const t = (k: string) => { const v = D[lang][k] ?? D.en[k]; return typeof v === "string" ? v : "" }

  /* Gallery media: lazy data-URI chunks, design when Work nears viewport,
     photo/posters on tab click, each video only on its play click. */
  const loadGallery = (tab: string) => {
    const jobs: [string, () => Promise<Record<string, string>>][] =
      tab === "design" ? [["design", () => import("@/data/gallery/design").then((m) => m.designMedia)], ["designExtra", () => import("@/data/gallery/design-extra").then((m) => m.designExtra)]]
      : tab === "photo" ? [["photoA", () => import("@/data/gallery/photo-a").then((m) => m.photoMedia as unknown as Record<string, string>)], ["photoB", () => import("@/data/gallery/photo-b").then((m) => m.photoMedia as unknown as Record<string, string>)], ["photoC", () => import("@/data/gallery/photo-c").then((m) => m.photoMedia as unknown as Record<string, string>)]]
      : [["postersA", () => import("@/data/gallery/video-posters-a").then((m) => m.videoPostersA)], ["postersB", () => import("@/data/gallery/video-posters-b").then((m) => m.videoPostersB)], ["postersC", () => import("@/data/gallery/video-posters-c").then((m) => m.videoPostersC)], ["postersD", () => import("@/data/gallery/video-posters-d").then((m) => m.videoPostersD)]]
    jobs.forEach(([key, fn]) => {
      if (galLoads.current[key]) return
      galLoads.current[key] = true
      fn().then((data) => setGal((s) => ({ ...s, [key]: data }))).catch(() => { galLoads.current[key] = false })
    })
  }
  const loadProject = (slug: string) => {
    if (projImgs[slug] || galLoads.current[`proj-${slug}`]) return
    galLoads.current[`proj-${slug}`] = true
    const one = (fn: () => Promise<{ images: string[] }>) => [fn]
    const loaders: Record<string, (() => Promise<{ images: string[] }>)[]> = {
      "beni-mellal": [() => import("@/data/gallery/project-beni-mellal"), () => import("@/data/gallery/project-beni-mellal-2"), () => import("@/data/gallery/project-beni-mellal-3"), () => import("@/data/gallery/project-beni-mellal-4")],
      "bonita": one(() => import("@/data/gallery/project-bonita")),
      "social-media": [() => import("@/data/gallery/project-social-media"), () => import("@/data/gallery/project-social-media-2"), () => import("@/data/gallery/project-social-media-3"), () => import("@/data/gallery/project-social-media-4"), () => import("@/data/gallery/project-social-media-5"), () => import("@/data/gallery/project-social-media-6"), () => import("@/data/gallery/project-social-media-7")],
      "flyers": one(() => import("@/data/gallery/project-flyers")),
      "social-vol1": one(() => import("@/data/gallery/project-social-vol1")), "seafood": one(() => import("@/data/gallery/project-seafood")),
      "ns-branding": one(() => import("@/data/gallery/project-ns-branding")),
      "food-social": one(() => import("@/data/gallery/project-food-social")),
    }
    const parts = loaders[slug] ?? []
    setProjImgs((st) => ({ ...st, [slug]: [] }))
    /* Parts load one by one so first sharp images show fast, rest follow. */
    parts.reduce((chain, fn) => chain.then(() => fn().then((mod) => setProjImgs((st) => ({ ...st, [slug]: [...(st[slug] ?? []), ...mod.images] })))).catch(() => {}), Promise.resolve())
  }
  const loadPhotoHi = (n: number, index: number) => {
    const batches = [() => import("@/data/gallery/photo-hi-a"), () => import("@/data/gallery/photo-hi-b"), () => import("@/data/gallery/photo-hi-c"), () => import("@/data/gallery/photo-hi-d"), () => import("@/data/gallery/photo-hi-e"), () => import("@/data/gallery/photo-hi-f"), () => import("@/data/gallery/photo-hi-g"), () => import("@/data/gallery/photo-hi-h"), () => import("@/data/gallery/photo-hi-i")]
    batches[Math.floor((n - 1) / 4)]().then((mod) => setLightbox((lb) => lb && lb.index === index && mod.photoHi[n] ? { ...lb, loading: true, items: lb.items.map((it, i) => i === index ? { ...it, src: mod.photoHi[n] } : it) } : lb)).catch(() => setLightbox((lb) => lb && lb.index === index ? { ...lb, loading: false } : lb))
  }
  const openPhoto = (n: number, list: number[]) => {
    const index = Math.max(0, list.indexOf(n))
    setLightbox({ items: list.map((m) => ({ src: photoAllRef.current[m], thumb: photoAllRef.current[m] })), index, loading: true, photos: list })
    loadPhotoHi(n, index)
  }
  const openImages = (imgs: string[], index: number, thumb?: string) => setLightbox({ items: imgs.map((src) => ({ src, thumb })), index, loading: true })
  const stepLightbox = (dir: 1 | -1) => setLightbox((lb) => {
    if (!lb || lb.items.length < 2) return lb
    const index = (lb.index + dir + lb.items.length) % lb.items.length
    if (lb.photos) queueMicrotask(() => loadPhotoHi(lb.photos![index], index))
    return { ...lb, index, loading: true }
  })
  const vidLoads = useRef<Record<string, boolean>>({})
  const prefetchVideo = (id: string) => {
    if (vid[id] || vidLoads.current[id]) return
    vidLoads.current[id] = true
    const loaders: Record<string, () => Promise<{ default: string }>> = VIDEO_LOADERS
    loaders[id]?.().then((m) => setVid((s) => ({ ...s, [id]: m.default }))).catch(() => { vidLoads.current[id] = false })
  }
  const playVideo = (id: string) => {
    setPlaying(id)
    if (vid[id]) return
    setLoadingVid(id)
    const loaders: Record<string, () => Promise<{ default: string }>> = VIDEO_LOADERS
    loaders[id]().then((m) => { setVid((s) => ({ ...s, [id]: m.default })); setPlaying(id) }).catch(() => {}).finally(() => setLoadingVid(null))
  }
  useEffect(() => {
    const onHash = () => {
      const r = parseRoute(); setRoute(r); setPlaying(null); setMenu(false); setShown(12)
      if (r.page === "work") { loadGallery(r.cat); if (r.project) { loadGallery("design"); loadProject(r.project) } scrollTo({ top: 0 }); requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true })) }
      else if (location.hash && location.hash !== "#hero") requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView())
    }
    addEventListener("hashchange", onHash)
    if (parseRoute().page === "work") onHash()
    return () => removeEventListener("hashchange", onHash)
  }, [])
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
    const pageTitle = route.page === "work" ? `${t("nav_work")} | NEDLSALAH` : t("doc_title")
    const pageDesc = route.page === "work" ? t("work_page_desc") : t("hero_lead")
    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute("content", pageDesc)
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", pageDesc)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", pageTitle)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", pageDesc)
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang === "ar" ? "ar_AE" : "en_US")
    store.set("site-lang", lang); store.set("site-theme", theme)
  }, [lang, theme, route.page])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" && (lightbox || menu)) {
        const root = document.querySelector(lightbox ? '[role="dialog"]' : "#mobile-menu")
        const focusables = root ? Array.from(root.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null) : []
        if (focusables.length) {
          const first = focusables[0], last = focusables[focusables.length - 1]
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        }
      }
      else if (e.key === "Escape") { setLightbox(null); setMenu(false) }
      else if (lightbox && e.key === "ArrowRight") stepLightbox(lang === "ar" ? -1 : 1)
      else if (lightbox && e.key === "ArrowLeft") stepLightbox(lang === "ar" ? 1 : -1)
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [lightbox, menu, lang])
  useEffect(() => {
    if (menu || lightbox) { if (!returnFocus.current) returnFocus.current = document.activeElement as HTMLElement | null }
    else if (returnFocus.current) { returnFocus.current.focus({ preventScroll: true }); returnFocus.current = null }
    document.body.style.overflow = menu || lightbox ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menu, lightbox])
  useEffect(() => {
    const f = () => setScrolled(scrollY > 600)
    addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f)
  }, [])

  /* Subtle work-card tilt: desktop fine pointer only, transform only. */
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let cur: HTMLElement | null = null
    const move = (e: PointerEvent) => { const el = (e.target as HTMLElement).closest?.(".work-frame") as HTMLElement | null; if (cur && cur !== el) { cur.style.setProperty("--rx", "0deg"); cur.style.setProperty("--ry", "0deg") } cur = el; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 5}deg`); el.style.setProperty("--rx", `${(0.5 - ((e.clientY - r.top) / r.height)) * 5}deg`) }
    const leave = () => { if (cur) { cur.style.setProperty("--rx", "0deg"); cur.style.setProperty("--ry", "0deg"); cur = null } }
    addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave)
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave) }
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-40% 0px -55% 0px" },
    )
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [route.page])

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
  }, [filter, route])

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
    const io = new IntersectionObserver((es) => { tstVisible.current = es.some((e) => e.isIntersecting) }, { rootMargin: "120px 0px" })
    io.observe(track)
    const tick = (now: number) => {
      if (document.hidden || !tstVisible.current) { last = now; raf = requestAnimationFrame(tick); return }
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
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [route.page])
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
      <h3><button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`svc${n}`} className="flex min-h-11 w-full items-center gap-3 py-3 text-start">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-md transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out", isOpen ? "bg-[#067490] text-white" : "bg-brand/15 text-accent")}><Icon className="size-5" aria-hidden="true" /></span>
        <span className="font-display flex-1 text-base font-semibold sm:text-lg">{t(`svc${n}_title`)}</span>
        <span className="text-sm tabular-nums text-accent">0{n}</span>
        <Plus aria-hidden="true" className={cn("size-5 shrink-0 text-accent transition-transform duration-200 ease-out", isOpen && "rotate-45")} />
      </button></h3>
      <div id={`svc${n}`} role="region" inert={!isOpen} className={cn("grid transition-[grid-template-rows] duration-250 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden"><div className="grid gap-3 pb-4 ps-12 text-sm">
          <p className="text-muted-foreground">{t(`svc${n}_desc`)}</p>
          <ul className="space-y-1.5 text-sm">{range(4).map((l) => <li key={l} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{t(`svc${n}_li${l}`)}</li>)}</ul>
          <div className="flex flex-wrap gap-x-5"><a href={`#/work/${["design", "design", "video", "design", "design", "photo"][i]}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">{t("svc_examples")}<ArrowUpRight className="size-4 flip" aria-hidden="true" /></a><a href={`/Web-v1/${lang === "ar" ? "ar/" : ""}services/${["social-media-strategy-management","post-graphic-design","motion-graphic-videos","paid-advertising","websites-landing-pages","photography-video"][i]}/`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">{t("svc_learn")}<ArrowUpRight className="size-4 flip" aria-hidden="true" /></a></div>
        </div></div>
      </div>
    </li>
  }
  const faqItem = (n: number) => {
    const i = n - 1
    const isOpen = faq === i
    return <div key={n} className="rv border-b border-border" style={{ transitionDelay: `${i * 50}ms` }}>
      <h3><button type="button" onClick={() => setFaq(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq${n}`} className="flex min-h-11 w-full items-center gap-3 py-3 text-start">
        <span className="text-sm tabular-nums text-accent">0{n}</span>
        <span className="font-display flex-1 text-base font-semibold sm:text-lg">{t(`faq${n}_q`)}</span>
        <Plus aria-hidden="true" className={cn("size-5 shrink-0 text-accent transition-transform duration-200 ease-out", isOpen && "rotate-45")} />
      </button></h3>
      <div id={`faq${n}`} role="region" inert={!isOpen} className={cn("grid transition-[grid-template-rows] duration-250 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden"><p className="pb-4 ps-8 text-sm leading-relaxed text-muted-foreground">{t(`faq${n}_a`)}</p></div>
      </div>
    </div>
  }

  const designAll = { ...gal.design, ...gal.designExtra }
  const photoAll = { ...gal.photoA, ...gal.photoB, ...gal.photoC }
  photoAllRef.current = photoAll
  const posterAll = { ...gal.postersA, ...gal.postersB, ...gal.postersC, ...gal.postersD }
  const overlay = (title?: string, sub?: string) => (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#04222b]/95 via-[#067490]/70 to-[#0892b1]/20 shadow-[inset_0_-90px_70px_rgba(6,116,144,.85)] p-4 opacity-0 transition-[transform,opacity,border-color,box-shadow,background-color] duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
      {title ? <span className="translate-y-3 text-start transition-[transform,opacity] duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"><span className="block text-sm font-bold leading-snug text-white">{title}</span>{sub ? <span className="mt-1 block text-xs font-semibold leading-snug text-white/90">{sub}</span> : null}</span> : <span />}
      <span className="grid size-10 shrink-0 translate-y-3 place-items-center rounded-full bg-[#067490] text-white shadow-lg shadow-black/30 transition-[transform,opacity,border-color,box-shadow,background-color] duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
        <ArrowUpRight className="size-5 flip" aria-hidden="true" />
      </span>
    </span>
  )
  const designGrid = (items: readonly string[]) => (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((id, idx) => { const i = DESIGN_WORK.indexOf(id as typeof DESIGN_WORK[number]); return (
        <figure key={id}>
          <a href={`#/work/design/${id}`} className="work-frame group relative block overflow-hidden rounded-lg" aria-label={`${t("work_open_project")}: ${t(`gal_d${i + 1}`)}`}>
            <GridImg src={designAll[id]} alt={t(`gal_d${i + 1}`)} width={720} height={563} aspect="aspect-[4/3]" delay={Math.min(idx, 11) * 40} />
            {overlay(t(`gal_d${i + 1}`))}
          </a>
        </figure>) })}
    </div>
  )
  const photoGrid = (items: number[]) => (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((n, idx) => (
        <figure key={n}>
          <button type="button" disabled={!photoAll[n]} onClick={() => photoAll[n] && openPhoto(n, items)} className="work-frame group relative block w-full overflow-hidden rounded-lg" aria-label={`${t("gal_photo_cap")} ${n}`}>
            <GridImg src={photoAll[n]} alt={t("gal_photo_cap")} width={800} height={601} aspect="aspect-[4/3]" delay={Math.min(idx, 11) * 40} />
            {overlay()}
          </button>
        </figure>
      ))}
    </div>
  )
  const videoGrid = (items: typeof VIDEO_WORK[number][]) => (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((v) => { const i = VIDEO_WORK.findIndex((x) => x.id === v.id); return (
        <figure key={v.id}>
          <div className="work-frame overflow-hidden rounded-lg bg-black">
            {playing === v.id && vid[v.id] ? (
              <video src={vid[v.id]} poster={posterAll[v.id]} controls autoPlay playsInline preload="auto" aria-label={`${t("gal_video_cap")} ${i + 1}`} className="aspect-[9/16] w-full object-cover" />
            ) : (
              <button type="button" disabled={!posterAll[v.id]} onClick={() => playVideo(v.id)} onPointerEnter={() => prefetchVideo(v.id)} onFocus={() => prefetchVideo(v.id)} onTouchStart={() => prefetchVideo(v.id)} className="group relative block w-full" aria-label={`${t("gal_play")}: ${`${t("gal_video_cap")} ${i + 1}`}`}>
                <GridImg src={posterAll[v.id]} alt={`${t("gal_video_cap")} ${i + 1}`} width={360} height={640} aspect="aspect-[9/16]" delay={Math.min(i % 12, 11) * 40} />
                <span className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent opacity-70 transition-[transform,opacity,border-color,box-shadow,background-color] duration-300 ease-out group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute inset-0 grid place-items-center"><span className={cn("grid size-14 place-items-center rounded-full bg-[#067490] text-white shadow-xl shadow-black/40 transition-[transform,opacity,border-color,box-shadow,background-color] duration-300 ease-out group-hover:scale-105 group-hover:bg-[#25bddc]", loadingVid === v.id && "animate-pulse")}><Play className="ms-0.5 size-6" fill="currentColor" aria-hidden="true" /></span></span>
                <span className="absolute bottom-3 end-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">{v.dur}</span>
              </button>
            )}
          </div>
        </figure>) })}
    </div>
  )
  const catTabs = (current: string, hrefMode: boolean) => (
    <div role="group" aria-label={t("aria_filter")} className="mt-3 flex flex-wrap gap-2 sm:mt-4">
      {FILTERS.map(([f, k]) => hrefMode
        ? <a key={f} href={`#/work/${f}`} aria-current={current === f ? "page" : undefined} className={cn("inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5", current === f ? "border-transparent bg-[#067490] text-white" : "border-border hover:bg-brand/15")}>{t(k)}<span className="ms-2 font-semibold tabular-nums"><CountUp to={f === "design" ? DESIGN_WORK.length : f === "photo" ? PHOTO_WORK.length : VIDEO_WORK.length} /></span></a>
        : <button key={f} type="button" aria-pressed={current === f} onClick={() => { setFilter(f); setPlaying(null); loadGallery(f) }} className={cn("min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5", current === f ? "border-transparent bg-[#067490] text-white" : "border-border hover:bg-brand/15")}>{t(k)}<span className="ms-2 font-semibold tabular-nums"><CountUp to={f === "design" ? DESIGN_WORK.length : f === "photo" ? PHOTO_WORK.length : VIDEO_WORK.length} /></span></button>)}
    </div>
  )
  const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[transform,background-color,border-color,color,opacity] duration-200 ease-out hover:-translate-y-0.5"
  const btnPrimary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#067490] px-8 text-sm font-semibold text-white shadow-xl shadow-brand/25 hover:bg-[#067490] transition-[transform,box-shadow,opacity] duration-200 ease-out hover:-translate-y-0.5"
  const proofCounts = [["design", "8", "work_count_design"], ["photo", String(PHOTO_WORK.length), "work_count_photo"], ["video", String(VIDEO_WORK.length), "work_count_video"]] as const
  /* Top nav active item: scrollspy section on home; on every work route
     (#/work, #/work/design|photo|video, project detail) it is Work,
     since those pages have no home sections for the scrollspy to see. */
  const navActive = route.page === "work" ? "work" : active
  /* Hero cursor glow sample (SN approved 2026-12-22): CSS gradient only,
     desktop fine pointer, rAF-throttled CSS vars, no re-render. */
  const heroGlowRaf = useRef(0)
  const onHeroPointerMove = (e: { pointerType: string; clientX: number; clientY: number; currentTarget: HTMLElement }) => {
    if (e.pointerType !== "mouse") return
    const el = e.currentTarget, x = e.clientX, y = e.clientY
    if (heroGlowRaf.current) return
    heroGlowRaf.current = requestAnimationFrame(() => {
      heroGlowRaf.current = 0
      const r = el.getBoundingClientRect()
      el.style.setProperty("--mx", `${x - r.left}px`)
      el.style.setProperty("--my", `${y - r.top}px`)
    })
  }

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#067490] focus:px-4 focus:py-2 focus:text-white">{t("skip")}</a>
      <ScrollProgress />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
        <div className="flex h-14 w-full max-w-[1120px] items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 sm:gap-4 sm:px-5 shadow-2xl shadow-black/20">
          <a href="#hero" className="font-display shrink-0 text-base font-extrabold sm:text-lg" aria-label="NEDLSALAH">NEDL<span className="text-accent">SALAH</span></a>
          <nav aria-label={t("aria_main")} className="hidden lg:block"><ul className="flex gap-1">
            {NAV.map(([id, k]) => <li key={id}><a href={id === "work" ? "#/work" : `#${id}`} aria-current={navActive === id ? "page" : undefined} className={cn("inline-flex min-h-11 items-center px-3 py-1.5 text-sm font-medium transition-[color,box-shadow] duration-200 ease-out hover:text-foreground", navActive === id ? "text-accent shadow-[inset_0_-1px_0_var(--accent)]" : "text-muted-foreground")}>{t(k)}</a></li>)}
          </ul></nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label={t("aria_lang")} aria-pressed={lang === "ar"} className="min-h-11 min-w-11 rounded-full px-2 py-1.5 text-xs sm:px-3 font-semibold hover:bg-brand/20">
              <span className={lang === "en" ? "text-accent" : "opacity-50"}>EN</span> / <span className={lang === "ar" ? "text-accent" : "opacity-50"}>AR</span>
            </button>
            <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t(theme === "dark" ? "aria_light" : "aria_dark")} aria-pressed={theme === "light"} className="grid size-11 place-items-center rounded-full text-accent hover:bg-brand/20">
              {theme === "dark" ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={t(menu ? "aria_menu_close" : "aria_menu_open")} className="grid size-11 place-items-center rounded-full text-accent hover:bg-brand/20 lg:hidden">
              {menu ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" inert={!menu} aria-hidden={!menu} className={cn("fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-background px-8 transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out lg:hidden", menu ? "opacity-100" : "pointer-events-none opacity-0")}>
        {NAV.map(([id, k], i) => <a key={id} href={id === "work" ? "#/work" : `#${id}`} onClick={() => setMenu(false)} className="font-display flex items-baseline gap-4 py-2 text-4xl font-bold"><span className="text-sm text-accent">0{i + 1}</span>{t(k)}</a>)}
        <a href={wa(t)} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#067490] px-6 text-base font-semibold text-white">{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" />{ext}</a>
        <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex min-h-11 items-center text-muted-foreground">{EMAIL}</a>
      </div>

      {route.page === "work" ? (
      <main id="main" tabIndex={-1} className="pt-24 outline-none sm:pt-28">
        <section className="relative overflow-hidden pb-14"><div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          {route.project ? (() => { const i = DESIGN_WORK.indexOf(route.project as typeof DESIGN_WORK[number]); const imgs = projImgs[route.project]; const cover = designAll[route.project]; return (<>
            <a href="#/work/design" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline"><ArrowLeft className="size-4 flip" aria-hidden="true" />{t("work_back")}</a>
            <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">{i >= 0 ? t(`gal_d${i + 1}`) : t("nav_work")}</h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{t("work_design_desc")}</p>
            <h2 className="sr-only">{t("work_project_images")}</h2>
            <div className="mt-7 columns-1 gap-5 sm:columns-2 sm:gap-6">
              {(!imgs || imgs.length === 0) && ["aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[16/10]", "aspect-[4/5]", "aspect-[3/2]"].map((a, n) => <span key={n} aria-hidden="true" className={cn("relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-lg bg-surface sm:mb-6", a)}>{cover && <img src={cover} alt="" className="absolute inset-0 h-full w-full scale-110 animate-pulse object-cover opacity-70 blur-2xl" />}<span className="absolute inset-0 animate-pulse bg-brand/10" /></span>)}
              {imgs?.map((src, n) => <DetailImg key={`${route.project}-${n}`} src={src} cover={cover} alt={i >= 0 ? t(`gal_d${i + 1}`) : ""} label={t("work_project_images")} delay={Math.min(n, 8) * 60} onClick={() => openImages(imgs, n, cover)} />)}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface/60 p-5 sm:p-6">
              <p className="font-display max-w-md text-lg font-semibold leading-snug">{t("work_cta")}</p>
              <a href={wa(t)} target="_blank" rel="noopener noreferrer" className={btnPrimary}>{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" aria-hidden="true" />{ext}</a>
            </div>
            <h2 className="font-display mt-12 text-2xl font-bold">{t("work_more_design")}</h2>
            {designGrid(DESIGN_WORK.filter((x) => x !== route.project).slice(0, 3))}
          </>) })() : (<>
            <a href="#hero" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline"><ArrowLeft className="size-4 flip" aria-hidden="true" />{t("work_home")}</a>
            <Heading text={t("work_page_title")} />
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{t("work_page_desc")}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {FILTERS.map(([f, k]) => <a key={f} href={`#/work/${f}`} aria-current={route.cat === f ? "page" : undefined} className={cn("group rounded-lg border p-5 transition-[transform,opacity,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-2xl hover:shadow-brand/20", route.cat === f ? "border-accent/60 bg-brand/10" : "border-border bg-surface/60")}><span className="font-display flex items-center justify-between text-lg font-semibold">{t(k)}<ArrowUpRight className="size-5 text-accent transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" /></span><span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{t(`work_${f}_desc`)}</span><span className="mt-4 flex items-baseline gap-2"><span className="font-display text-3xl font-extrabold tabular-nums text-accent"><CountUp to={f === "design" ? DESIGN_WORK.length : f === "photo" ? PHOTO_WORK.length : VIDEO_WORK.length} /></span><span className="text-[13px] font-semibold text-muted-foreground">{f === "design" ? t("filter_design") : f === "photo" ? t("work_count_photo") : t("work_count_video")}</span></span></a>)}
            </div>
            {route.cat === "design" && designGrid(DESIGN_WORK)}
            {route.cat === "photo" && <>{photoGrid(PHOTO_WORK.slice(0, shown))}{shown < PHOTO_WORK.length && <div className="mt-8 text-center"><button type="button" onClick={() => setShown((v) => v + 12)} className="inline-flex min-h-12 items-center rounded-full border border-accent/60 px-8 text-sm font-semibold text-accent transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand/15">{t("work_load_more")} ({PHOTO_WORK.length - shown})</button></div>}</>}
            {route.cat === "video" && <>{videoGrid(VIDEO_WORK.slice(0, shown))}{shown < VIDEO_WORK.length && <div className="mt-8 text-center"><button type="button" onClick={() => setShown((v) => v + 12)} className="inline-flex min-h-12 items-center rounded-full border border-accent/60 px-8 text-sm font-semibold text-accent transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand/15">{t("work_load_more")} ({VIDEO_WORK.length - shown})</button></div>}</>}
          </>)}
        </div></section>
      </main>
      ) : (
      <main id="main" tabIndex={-1} className="outline-none">
        {/* HERO, centered text only, exactly 100svh, no image/orb/visual */}
        <section id="hero" onPointerMove={onHeroPointerMove} className="relative flex h-svh flex-col items-center justify-center overflow-x-clip px-5 pt-16 sm:px-8">
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 size-[min(720px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70" />
          <div aria-hidden="true" className="hero-cursor-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto w-full max-w-4xl text-center">
              <div className="hero-rv">
                <div className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm">
                  <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-accent" /></span>
                  <span>{t("hero_badge")}</span>
                </div>
              </div>
              <h1 key={lang} style={{ "--d": "80ms" } as CSSProperties} className="hero-rv font-display text-[clamp(2.9rem,min(11vw,14vh),7rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                {t("hero_h1")}
              </h1>
              <div className="hero-rv" style={{ "--d": "160ms" } as CSSProperties}>
                <p className="mx-auto mt-5 max-w-2xl text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-lg">{t("hero_lead")}</p>
              </div>
              <div className="hero-rv" style={{ "--d": "240ms" } as CSSProperties}>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                  <a href={wa(t)} target="_blank" rel="noopener noreferrer" className="transition-transform hover:-translate-y-0.5"><span className="inline-flex h-13 items-center justify-center rounded-full bg-[#067490] px-8 text-sm font-semibold text-white shadow-xl shadow-brand/25 transition-colors hover:bg-[#067490]">{t("hero_cta_services")}<ArrowUpRight className="ms-2 size-4 flip" />{ext}</span></a>
                  <a href="#work" className="group inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold hover:text-accent">{t("hero_cta_contact")}<ArrowUpRight className="size-4 flip transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" /></a>
                </div>
              </div>
              <div className="hero-rv" style={{ "--d": "320ms" } as CSSProperties}>
                <ul className="mx-auto mt-8 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-2 border-y border-border/70 px-5 py-2.5 text-sm font-medium text-muted-foreground">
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

        {/* WORK preview, full galleries on the Work page */}
        <Section id="work" alt>
          <Heading text={t("work_title")} />
          <R d={120}><p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{t("work_desc")}</p></R>
          <R d={160}><ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1 sm:mt-4" aria-label={t("work_eyebrow")}>
            {proofCounts.map(([f, n, k]) => <li key={f}><a href={`#/work/${f}`} className="group inline-flex min-h-11 items-baseline gap-2"><span className="font-display text-2xl font-extrabold tabular-nums text-accent"><CountUp to={Number(n)} /></span><span className="text-sm text-muted-foreground group-hover:text-foreground group-hover:underline">{f === "design" ? t("filter_design") : t(k)}</span></a></li>)}
          </ul></R>
          {catTabs(filter, false)}
          {designAll[DESIGN_WORK[0]] && <R d={140}><figure className="mt-5 sm:mt-6"><a href={`#/work/design/${DESIGN_WORK[0]}`} className="work-frame group relative block overflow-hidden rounded-lg" aria-label={`${t("work_open_project")}: ${t("gal_d1")}`}><GridImg src={designAll[DESIGN_WORK[0]]} alt={t("gal_d1")} width={1440} height={620} aspect="aspect-[16/10] sm:aspect-[21/9]" />{overlay(t("gal_d1"))}</a></figure></R>}
          <p role="status" aria-live="polite" className="sr-only">{(filter === "design" && !gal.design) || (filter === "photo" && !gal.photoA) || (filter === "video" && !gal.postersA) ? t("gallery_loading") : ""}</p>
          {filter === "design" && designGrid(DESIGN_WORK)}
          {filter === "photo" && photoGrid(PHOTO_WORK.slice(0, 8))}
          {filter === "video" && videoGrid(VIDEO_WORK.slice(0, 4))}
          <R d={100}><p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">{t("work_note")}</p></R>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="#/work" className={btnPrimary}>{t("work_view_all")}<ArrowUpRight className="size-4 flip" aria-hidden="true" /></a>
            <a href={wa(t)} target="_blank" rel="noopener noreferrer" className={cn(btn, "border border-accent/60 text-accent hover:bg-brand/15")}>{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" aria-hidden="true" />{ext}</a>
          </div>
        </Section>

        {/* SERVICES, compact header + two-column accordion */}
        <Section id="services">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Heading text={t("svc_title")} />
              <R d={120}><p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{t("svc_desc")}</p></R>
            </div>
            <R d={160}><div className="flex flex-wrap items-center gap-3 pb-0.5">
              <a href={wa(t)} target="_blank" rel="noopener noreferrer" className={cn(btn, "bg-[#067490] text-white hover:bg-[#067490]")}>{t("cta_whatsapp")}<ArrowUpRight className="size-4 flip" />{ext}</a>
            </div></R>
          </div>
          <div className="mt-7 grid items-start border-t border-border lg:grid-cols-2 lg:gap-x-12">
            {[range(3), [4, 5, 6]].map((col, ci) => <ol key={ci}>{col.map(svcItem)}</ol>)}
          </div>
          <R d={100}><h3 className="font-display mt-9 text-xl font-semibold sm:text-2xl">{t("eng_title")}</h3></R>
          <div className="mt-4 grid auto-rows-fr items-stretch gap-4 sm:gap-5 lg:grid-cols-3">
            {range(3).map((n, i) => (
              <R key={n} className="h-full" d={i * 70}><div className="flex h-full flex-col rounded-lg border border-border bg-surface/60 p-5 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/50">
                <h4 className="font-display text-lg font-semibold">{t(`eng${n}_title`)}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`eng${n}_desc`)}</p>
                <ul className="mt-3 space-y-1.5 text-sm">{range(3).map((l) => <li key={l} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{t(`eng${n}_li${l}`)}</li>)}</ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4">
                  <a href={wa(t)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#067490] px-4 text-sm font-semibold text-white transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:opacity-90">{t("eng_cta")}<ArrowUpRight className="size-4 flip" aria-hidden="true" />{ext}</a>
                  <a href={`#/work/${["design", "video", "design"][i]}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">{t("eng_examples")}<ArrowUpRight className="size-4 flip" aria-hidden="true" /></a>
                </div>
              </div></R>
            ))}
          </div>
          <R d={160}><p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t("eng_note")}</p></R>
        </Section>

        {/* WHY, bento */}
        <Section id="why">
          <Heading text={t("why_title")} />
          <R d={120}><p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{t("why_desc")}</p></R>
          <ul className="mt-7 grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {range(4).map((n, i) => {
              const Icon = WHY_ICONS[i]
              return <li key={n} className="h-full">
                <R className="h-full" d={i * 70}><div className="h-full rounded-lg transition-transform duration-300 hover:-translate-y-1 overflow-hidden border border-border bg-surface/60 hover:border-accent/50"><div className="flex h-full flex-col p-4 sm:p-5">
                  <span className="grid size-9 place-items-center rounded-xl bg-brand/15 text-accent"><Icon className="size-5" aria-hidden="true" /></span>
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
            <R><div className="relative overflow-hidden rounded-lg bg-[#0e0d12] transition-transform duration-300 hover:scale-[1.01]">
              <picture><source type="image/webp" srcSet={`${import.meta.env.BASE_URL}img/me-640.webp 640w, ${import.meta.env.BASE_URL}img/me-1100.webp 1100w`} sizes="(min-width:1024px) 34vw, 100vw" /><img src={`${import.meta.env.BASE_URL}img/me.jpg`} alt={t("about_alt")} loading="lazy" decoding="async" fetchPriority="low" width={1100} height={1100} className="mx-auto aspect-[4/3] max-h-64 w-full object-contain lg:max-h-none" /></picture>
            </div></R>
            <div>
              <Heading text={t("about_title")} />
              <R d={120}><p className="mt-3 text-base leading-relaxed sm:text-lg">{t("about_p1")}</p></R>
              <R d={180}><p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t("about_p2")}</p></R>
              <R d={220}><ul className="mt-5 grid gap-2 border-t border-border pt-4 text-sm sm:grid-cols-3">{range(3).map((n) => <li key={n} className="flex gap-2 rounded-md border border-border bg-background/50 p-3"><span className="grid size-6 shrink-0 place-items-center rounded-md bg-brand/15"><Check className="size-3.5 text-accent" aria-hidden="true" /></span>{t(`about_c${n}`)}</li>)}</ul></R>
            </div>
          </div>
        </Section>

        {/* PROCESS, route cards */}
        <Section id="process">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            <Heading text={t("proc_title")} />
            <R d={120}><p className="pb-0.5 text-[15px] leading-relaxed text-muted-foreground">{t("proc_desc")}</p></R>
          </div>
          <ol className="relative mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"><ProcessLine />
            {range(4).map((n) => <li key={n} className="relative h-full"><R className="h-full" d={(n - 1) * 70}><div className="h-full rounded-lg border border-border border-t-2 border-t-brand/60 bg-background/60 p-5 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/50">
              <span className="relative z-10 grid size-9 place-items-center rounded-md bg-[#067490] font-display text-lg font-bold text-white shadow-lg shadow-brand/40">{n}</span>
              <h3 className="font-display mt-2.5 text-lg font-semibold">{t(`proc${n}_title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`proc${n}_desc`)}</p>
            </div></R></li>)}
          </ol>
        </Section>

        {/* SKILLS + CERTIFICATIONS, one section */}
        <Section id="skills">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            <Heading text={t("skills_title")} />
            <R d={120}><p className="pb-0.5 text-[15px] leading-relaxed text-muted-foreground">{t("skills_desc")}</p></R>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map(([k, items], si) => (
              <R key={k} className="h-full" d={si * 60}><div className="h-full rounded-lg border border-border bg-background/60 p-5 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/50">
                {(() => { const SkillIcon = SKILL_ICONS[k] ?? Target; return <h3 className="flex items-center gap-2 font-semibold"><SkillIcon className="size-5 text-accent" aria-hidden="true" />{t(k)}</h3> })()}
                <ul className="mt-2.5 flex flex-wrap gap-1.5">{items.map((s) => <li key={s} className="rounded-md border border-border bg-surface/70 px-3 py-1 text-[13px] transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:border-accent/60 hover:text-accent">{s}</li>)}</ul>
              </div></R>
            ))}
          </div>
          <div id="certifications" className="rv mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Award className="size-4 text-accent" aria-hidden="true" />{t("certs_title")}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {CERTS.map((prov, i) => <li key={prov} className="rounded-md border border-border bg-background/60 px-3 py-1 text-[13px] transition-colors hover:border-accent/60">{t(`cert${i + 1}_title`)} <span className="text-muted-foreground">· {prov}</span></li>)}
            </ul>
          </div>
        </Section>

        {/* TESTIMONIALS */}
        <Section id="testimonials">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading text={t("tst_title")} />
            <div className="flex items-center gap-2 pb-1"><span className="me-1 hidden text-xs text-muted-foreground sm:block">{t("tst_hint")}</span>
              <button type="button" onClick={() => tstShift(-1)} aria-label={t("tst_prev")} className="grid size-11 place-items-center rounded-full border border-accent/50 text-accent transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:bg-brand/20">{lang === "ar" ? <ChevronRight className="size-5" aria-hidden="true" /> : <ChevronLeft className="size-5" aria-hidden="true" />}</button>
              <button type="button" onClick={() => tstShift(1)} aria-label={t("tst_next")} className="grid size-11 place-items-center rounded-full border border-accent/50 text-accent transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:bg-brand/20">{lang === "ar" ? <ChevronLeft className="size-5" aria-hidden="true" /> : <ChevronRight className="size-5" aria-hidden="true" />}</button>
            </div>
          </div>
          <R><div dir="ltr" className="tst-viewport relative mt-4 overflow-hidden py-1" onMouseEnter={() => { tstPaused.current = true }} onMouseLeave={() => { tstPaused.current = false }} onFocus={() => { tstPaused.current = true }} onBlur={() => { tstPaused.current = false }} onPointerDown={tstPointerDown} onPointerMove={tstPointerMove} onPointerUp={tstPointerEnd} onPointerCancel={tstPointerEnd} onClickCapture={(e) => { if (tstSuppressClick.current) { e.preventDefault(); e.stopPropagation(); tstSuppressClick.current = false } }} onDragStart={(e) => e.preventDefault()}>
            <div ref={tstTrack} className="tst-track">
              {[0, 1].map((half) => (
                <div key={half} aria-hidden={half === 1} inert={half === 1} className="flex shrink-0 gap-4 pe-4">
                  {range(4).map((n) => (
                    <figure key={n} dir={lang === "ar" ? "rtl" : "ltr"} className="relative flex min-h-[190px] w-[85vw] max-w-[330px] shrink-0 flex-col overflow-hidden rounded-lg border border-border bg-surface/60 p-5 text-start transition-colors hover:border-accent/50 sm:w-[340px] sm:max-w-none">
                      <span className="inline-flex w-fit rounded-full bg-brand/15 px-2.5 py-1 text-xs font-semibold text-accent">{t(`tst${n}_label`)}</span>
                      <span aria-hidden="true" className="font-display mt-2 block text-3xl leading-none text-accent/70">“</span><blockquote className="mt-1 text-[15px] leading-relaxed">“{t(`tst${n}_q`)}”</blockquote>
                      <figcaption className="mt-auto border-t border-border pt-3 text-[13px] font-medium text-muted-foreground">{t(`tst${n}_role`)}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-background to-transparent" />
          </div></R>
        </Section>

        {/* FAQ, compact header + two-column accordion */}
        <Section id="faq" alt>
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
          <div className="relative overflow-hidden rounded-lg border border-border bg-surface/70 px-6 py-8 sm:px-10 sm:py-10">
            <div className="hero-glow pointer-events-none absolute inset-x-0 -top-24 mx-auto size-[420px] rounded-full" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div className="text-center lg:text-start">
                <Heading text={t("cta_title")} />
                <R d={120}><p className="mx-auto mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground lg:mx-0">{t("cta_desc")}</p></R>
                <R d={180}><a href={wa(t)} target="_blank" rel="noopener noreferrer" className={cn(btnPrimary, "mt-5")}>{t("cta_btn")}<ArrowUpRight className="size-4 flip" aria-hidden="true" />{ext}</a></R>
                <R d={220}><p className="mt-6 text-sm text-muted-foreground"><a href={`mailto:${EMAIL}`} className="font-medium text-foreground hover:text-accent">{EMAIL}</a><span aria-hidden="true"> · </span>{t("skill_langs")}<span aria-hidden="true"> · </span>{t("exp_loc1")}</p></R>
              </div>
              <R d={140}><ContactForm t={t} /></R>
            </div>
          </div>
        </Section>
      </main>
      )}
      {lightbox && (() => { const cur = lightbox.items[lightbox.index]; const many = lightbox.items.length > 1; const navBtn = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/50 text-white transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:bg-white/15"; return (
        <div role="dialog" aria-modal="true" aria-label={t("work_project_images")} aria-describedby="lightbox-counter" className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-5" onClick={() => setLightbox(null)} onTouchStart={(e) => { lightboxTouch.current = e.touches[0].clientX }} onTouchEnd={(e) => { const start = lightboxTouch.current; lightboxTouch.current = null; if (start === null || !many) return; const dx = e.changedTouches[0].clientX - start; if (Math.abs(dx) > 48) stepLightbox((dx < 0) !== (lang === "ar") ? 1 : -1) }}>
          <figure className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
            <span className="relative block">{lightbox.loading && cur.thumb && <img src={cur.thumb} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-105 rounded-md object-contain blur-xl" />}<img key={`${lightbox.index}-${cur.src.slice(0, 64)}`} ref={(el) => { if (el?.complete && el.naturalWidth > 0) setLightbox((lb) => lb?.loading ? { ...lb, loading: false } : lb) }} src={cur.src} alt={`${t("lightbox_image")} ${lightbox.index + 1} / ${lightbox.items.length}`} className={cn("relative max-h-[82svh] w-auto rounded-md object-contain transition-opacity duration-500", lightbox.loading && "opacity-0")} onLoad={() => setLightbox((lb) => lb ? { ...lb, loading: false } : lb)} onError={() => setLightbox((lb) => lb ? { ...lb, loading: false } : lb)} /></span>
            {lightbox.loading && <span role="status" className="mt-2 block animate-pulse text-center text-sm text-white/80">{t("work_loading")}</span>}
            {many && <>
              <button type="button" onClick={() => stepLightbox(-1)} aria-label={lang === "ar" ? "السابق" : "Previous image"} className={cn(navBtn, "start-2 sm:-start-16")}><ChevronLeft className="size-6 flip" aria-hidden="true" /></button>
              <button type="button" onClick={() => stepLightbox(1)} aria-label={lang === "ar" ? "التالي" : "Next image"} className={cn(navBtn, "end-2 sm:-end-16")}><ChevronRight className="size-6 flip" aria-hidden="true" /></button>
            </>}
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm font-medium tabular-nums text-white">
              <span id="lightbox-counter" aria-live="polite">{many ? `${lightbox.index + 1} / ${lightbox.items.length}` : ""}</span>
              <button type="button" autoFocus onClick={() => setLightbox(null)} aria-label={t("gal_close")} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out hover:bg-white/10"><X className="size-5" aria-hidden="true" /></button>
            </figcaption>
          </figure>
        </div>
      ) })()}

      <footer className="overflow-hidden border-t border-border pt-7">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2.5 px-5 text-sm text-muted-foreground sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="#hero" className="font-display inline-flex min-h-11 items-center text-lg font-extrabold text-foreground">NEDL<span className="text-accent">SALAH</span></a>
            <p>{t("footer_copy")}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border/70 pt-2">
            <nav aria-label={t("aria_main")}><ul className="flex flex-wrap gap-x-1">{NAV.map(([id, k]) => <li key={id}><a href={id === "work" ? "#/work" : `#${id}`} className="inline-flex min-h-11 items-center rounded-md px-2.5 hover:bg-brand/10 hover:text-accent">{t(k)}</a></li>)}</ul></nav>
            <a className="inline-flex min-h-11 items-center font-medium text-foreground hover:text-accent" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      <p aria-hidden="true" className="font-display pointer-events-none mt-4 select-none text-center text-[clamp(3rem,11vw,8rem)] font-extrabold leading-[.8] tracking-[-.04em] text-foreground/[.06]">NEDLSALAH</p></footer>
      <a href={wa(t)} target="_blank" rel="noopener noreferrer" aria-label={lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"} className="wa-glow fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-6 z-40 grid size-12 shadow-lg place-items-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-110 focus-visible:scale-110">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg><span className="sr-only">{t("ext_new")}</span>
      </a>
      <a href="#hero" aria-label={t("aria_top")} title={t("aria_top")} className={cn("fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 z-40 grid size-12 place-items-center rounded-full border border-border bg-surface text-accent shadow-lg transition-[transform,opacity,background-color,border-color,color] duration-200 ease-out", scrolled ? "visible opacity-100" : "pointer-events-none invisible opacity-0")}><ArrowUp className="size-5" strokeWidth={2.5} aria-hidden="true" /></a>
    </>
  )
}
