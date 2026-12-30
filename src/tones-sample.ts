// Tones SAMPLE preview only: active solely with ?tones=sample.
// Unifies every neutral onto the brand cyan hue family (#0892b1, ~192deg).
// Default homepage untouched. Contrast checked >=4.5 both themes.
export function initTonesSample() {
  if (new URLSearchParams(location.search).get("tones") !== "sample") return
  const css = `
  :root{
    --background:#07161c;--foreground:#e8f4f8;--surface:#0a1e26;--surface-raised:#0c212b;
    --muted-foreground:#a8c4cf;--service-desc:#c2d8e0;--border:#e8f4f81f;--frame-ring:#e8f4f826;
    --accent:#3cc1da;--brand:#0892b1;--glow:#0892b166;
  }
  [data-theme=light]{
    --background:#f4fafc;--foreground:#0a1e26;--surface:#e8f2f6;--surface-raised:#ffffff;
    --muted-foreground:#3d5a66;--service-desc:#2e4a56;--border:#0a1e261f;--frame-ring:#0a1e2626;
    --accent:#066f87;--brand:#0892b1;--glow:#0892b138;
  }
  body{background:var(--background);color:var(--foreground)}
  `
  const style=document.createElement("style");style.textContent=css;document.head.appendChild(style)
}
