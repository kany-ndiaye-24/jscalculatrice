const ecran = document.querySelector(".ecran");
const boutons = document.querySelectorAll("button");

let calcul = "";

// Mettre à jour l'affichage
function afficher() {
  ecran.value = calcul;
}

boutons.forEach(bouton => {
  bouton.addEventListener("click", () => {
    let valeur = bouton.textContent;

    switch (valeur) {

      case "AC":
        calcul = "";
        afficher();
        break;

      case "=":
        try {
          // Remplacer les symboles pour JS
          let resultat = calcul
            .replace(/x/g, "*")
            .replace(///g, "/");

          calcul = eval(resultat).toString();
          afficher();
        } catch {
          calcul = "";
          ecran.value = "Erreur";
        }
        break;

      case "%":
        calcul = (parseFloat(calcul) / 100).toString();
        afficher();
        break;

      default:
        calcul += valeur;
        afficher();
    }
  });
});
