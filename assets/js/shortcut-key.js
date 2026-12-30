// The navbar search entry is icon-only; keep the keyboard shortcut discoverable
// as a tooltip hint (⌘K on macOS, Ctrl K elsewhere) while the binding itself
// lives in assets/js/search-setup.js.
document.addEventListener("readystatechange", () => {
  if (document.readyState === "interactive") {
    const searchToggle = document.querySelector("#search-toggle");
    if (!searchToggle) return;

    const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    const shortcut = isMac ? "⌘K" : "Ctrl K";

    const label = (searchToggle.getAttribute("title") || "Search").replace(/\s*\((?:⌘K|Ctrl K)\)\s*$/, "");
    searchToggle.setAttribute("title", `${label} (${shortcut})`);
  }
});
