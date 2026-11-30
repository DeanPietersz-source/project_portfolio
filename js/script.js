alert("De pop up werkt!")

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

const afbeeldingen = document.querySelectorAll("img");

afbeeldingen.forEach((afbeelding, index) => {
  afbeelding.addEventListener("mouseenter", () => {
    const naam = afbeelding.alt || `afbeelding ${index + 1}`;
    console.log(`Gebruiker hovert over plaatje: ${naam}`);
  });
});

const links = document.querySelectorAll("a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    console.log(`Gebruiker heeft geklikt op link: ${link.textContent.trim()}`);
  });
});

const knoppen = document.querySelectorAll("button");

knoppen.forEach((knop) => {
  knop.addEventListener("click", () => {
    console.log(`Gebruiker heeft geklikt op knop: ${knop.textContent.trim()}`);
  });
});