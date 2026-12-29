var bonnes = [1, 2, 0, 1, 2, 0, 1, 2, 0, 1];

function corriger() {
  var form = document.getElementById("formQuiz");
  var corrige = document.getElementById("corrige");
  var note = 0;
  corrige.innerHTML = "";
  for (var i = 0; i < bonnes.length; i++) {
    var choix = form["q" + i];
    var juste = choix[bonnes[i]];
    if (juste.checked) {
      note++;
    }
    for (var k = 0; k < choix.length; k++) {
      var zone = choix[k].parentNode;
      zone.classList.remove("juste", "faux");
      if (k === bonnes[i]) { zone.classList.add("juste"); }
      else if (choix[k].checked) { zone.classList.add("faux"); }
    }
    var li = document.createElement("li");
    li.textContent = juste.parentNode.textContent.trim();
    li.style.color = juste.checked ? "green" : "red";
    corrige.appendChild(li);
  }
  document.getElementById("note").textContent =
    "Votre note : " + note + " / " + bonnes.length + " - Réponses correctes :";
}

document.getElementById("btnValider").addEventListener("click", corriger);
document.getElementById("formQuiz").addEventListener("reset", function () {
  document.getElementById("note").textContent = "";
  document.getElementById("corrige").innerHTML = "";
});

var formulaire = document.getElementById("formQuiz");
formulaire.addEventListener("change", function () {
  document.getElementById("avance").value =
    formulaire.querySelectorAll("input:checked").length;
});
formulaire.addEventListener("reset", function () {
  document.getElementById("avance").value = 0;
  var zones = formulaire.querySelectorAll(".choix");
  for (var z of zones) { z.classList.remove("juste", "faux"); }
});
