const titel = document.querySelector("#opdracht-titel");
const tekst = document.querySelector("#opdracht-tekst");
const knop = document.querySelector("#opdracht-knop");

knop.addEventListener("click", () => {
    titel.textContent = "Welkom bij DOM!";
    tekst.style.color = "red";
    knop.textContent = "Gelukt!";
});
