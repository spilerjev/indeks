/* Vstop svežnja FS (build-web.js fs): kot dist/preview-entry.jsx, plus KaTeX za matematični zapis (FACULTY.katex). */
import React from "react";
import { createRoot } from "react-dom/client";
import katex from "katex";
import App from "./indeks-app.jsx";
window.katex = katex;
createRoot(document.getElementById("root")).render(<App />);
