// TVU Bootstrap 5.3 Lab - Shared Theme Controller
(function () {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeText = document.getElementById("themeText");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-bs-theme", theme);
    try {
      localStorage.setItem("tvu_bs_theme", theme);
    } catch (e) {}
    if (themeIcon && themeText) {
      themeIcon.className = theme === "dark" ? "bi bi-sun-fill text-warning" : "bi bi-moon-stars-fill";
      themeText.textContent = theme === "dark" ? "Sáng" : "Tối";
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  let saved = "light";
  try {
    const paramTheme = new URLSearchParams(window.location.search).get("theme");
    const stored = paramTheme || localStorage.getItem("tvu_bs_theme");
    saved = stored === "dark" ? "dark" : "light";
  } catch (e) {}
  applyTheme(saved);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const next = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }
})();
