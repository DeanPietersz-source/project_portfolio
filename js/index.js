const uur = new Date().getHours();

if (uur >= 6 && uur < 12) {
  alert("Goedemorgen, Dean!");
} else if (uur >= 12 && uur < 18) {
  alert("Goedemiddag, Dean!");
} else if (uur >= 18 && uur < 23) {
  alert("Goedenavond, Dean!");
}