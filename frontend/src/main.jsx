import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Always start at the top of the page on load/refresh instead of the
// browser restoring the previous scroll position, and drop any leftover
// section hash from the URL so it doesn't point at a section that isn't
// actually in view.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);
if (window.location.hash) {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
