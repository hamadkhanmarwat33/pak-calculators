/* Pak Calculators common: theme toggle + analytics placeholder. */
(function () {
  var saved = null;
  try { saved = localStorage.getItem("pakcalc-theme"); } catch (e) {}
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
    document.documentElement.setAttribute("data-theme", "dark");
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function label() { btn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "Light mode" : "Dark mode"; }
    label();
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("pakcalc-theme", next); } catch (e) {}
      label();
    });
  });
})();
/* Google Analytics 4 (free) — set MEASUREMENT_ID to the site's G-XXXXXXXXXX stream ID from analytics.google.com to activate. Empty = no tracking. */
(function () { var MEASUREMENT_ID = ""; if (!MEASUREMENT_ID) return; var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID; document.head.appendChild(s); window.dataLayer = window.dataLayer || []; function gtag() { window.dataLayer.push(arguments); } window.gtag = gtag; gtag("js", new Date()); gtag("config", MEASUREMENT_ID, { anonymize_ip: true }); })();
