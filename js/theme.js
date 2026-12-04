const themeButton = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const rootElement = document.documentElement;

rootElement.dataset.theme = savedTheme === "dark" ? "dark" : "light";

if (themeButton) {
  const updateThemeButton = () => {
    const isDarkMode = rootElement.dataset.theme === "dark";
    themeButton.textContent = isDarkMode ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(isDarkMode));
  };

  updateThemeButton();

  themeButton.addEventListener("click", () => {
    const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
    rootElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeButton();
  });
}
