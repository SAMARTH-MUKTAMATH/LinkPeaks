import { createRoot } from "react-dom/client";
import "@fontsource-variable/anek-latin";
import "@fontsource/yellowtail/latin-400.css";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

// A tap or key press skips the intro.
const skipIntro = () => document.getAnimations().forEach((animation) => animation.finish());
addEventListener("pointerdown", skipIntro, { once: true });
addEventListener("keydown", skipIntro, { once: true });
