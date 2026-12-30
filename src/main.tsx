import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App"
import { initMotionSample } from "./motion-sample"
import { initTonesSample } from "./tones-sample"

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
initMotionSample()
initTonesSample()
