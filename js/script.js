const countdownElements = {
  days: document.getElementById("countdown-days"),
  hours: document.getElementById("countdown-hours"),
  minutes: document.getElementById("countdown-minutes"),
  seconds: document.getElementById("countdown-seconds"),
};
const countdownStatus = document.getElementById("countdown-status");

if (Object.values(countdownElements).every(Boolean) && countdownStatus) {
  const deadline = new Date(2026, 11, 18, 23, 59, 59);

  const updateCountdown = () => {
    const remainingSeconds = Math.max(
      0,
      Math.floor((deadline.getTime() - Date.now()) / 1000),
    );
    const days = Math.floor(remainingSeconds / 86400);
    const hours = Math.floor((remainingSeconds % 86400) / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    countdownElements.days.textContent = String(days);
    countdownElements.hours.textContent = String(hours).padStart(2, "0");
    countdownElements.minutes.textContent = String(minutes).padStart(2, "0");
    countdownElements.seconds.textContent = String(seconds).padStart(2, "0");

    if (remainingSeconds === 0) {
      countdownStatus.textContent = "De inleverdeadline is verstreken.";
      clearInterval(countdownInterval);
    }
  };

  const countdownInterval = setInterval(updateCountdown, 1000);
  updateCountdown();
}

console.log(
  `[Pagina geladen] ${document.title} (${window.location.pathname.split("/").pop() || "index.html"})`,
);

document.querySelectorAll("img").forEach((afbeelding, index) => {
  afbeelding.addEventListener("mouseenter", () => {
    const naam = afbeelding.alt?.trim() || `Plaatje ${index + 1}`;
    console.log(`[Hover] Gebruiker hovert over afbeelding: "${naam}"`);
  });
});

document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    const tekst = link.textContent.trim() || "Link zonder tekst";
    console.log(`[Klik] Gebruiker heeft geklikt op link: "${tekst}"`);
  });
});

document.querySelectorAll("button").forEach((knop) => {
  knop.addEventListener("click", () => {
    const tekst =
      knop.textContent.trim() ||
      knop.getAttribute("aria-label") ||
      "Knop zonder tekst";
    console.log(`[Klik] Gebruiker heeft geklikt op knop: "${tekst}"`);
  });
});

document.querySelectorAll("form").forEach((formulier) => {
  formulier.addEventListener("submit", () => {
    console.log(`[Formulier] Gebruiker heeft een formulier verzonden`);
  });
});