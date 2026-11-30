const themeButton = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

if (themeButton) {
  const updateThemeButton = () => {
    const isDarkMode = document.body.classList.contains("dark-mode");
    themeButton.textContent = isDarkMode ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(isDarkMode));
  };

  updateThemeButton();

  themeButton.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
    updateThemeButton();
  });
}
