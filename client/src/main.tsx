import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

window.addEventListener("load", () => {
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/webp";
  link.href = "/favicon.webp";
  document.head.appendChild(link);
});
