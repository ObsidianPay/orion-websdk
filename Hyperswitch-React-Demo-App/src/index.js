import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";

// obsidian: fonts from the checkout SDK's own server (<sdk origin>/fonts), not Google Fonts
try {
  const fonts = `${new URL(SCRIPT_SRC).origin}/fonts`;
  ["cairo", "ibm-plex-sans", "quicksand", "qwitcher-grypen"].forEach((slug) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${fonts}/${slug}.css`;
    document.head.appendChild(link);
  });
} catch (e) {
  // no SDK address configured: the system font is used
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById("app")
);
