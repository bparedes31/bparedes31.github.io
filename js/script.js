// Formulari demostratiu: si la validació HTML5 és correcta, mostrem un missatge
// i evitem que la pàgina es recarregui (no hi ha servidor d'enviament).
document.getElementById('formulari').addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('resultat').textContent =
    "Dades correctes! Formulari demostratiu: l'enviament real no està configurat.";
  this.reset();
});
