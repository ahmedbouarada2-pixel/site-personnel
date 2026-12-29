
document.getElementById("entete").innerHTML = `
    <h1>Ahmed Bouarada</h1>
    <p>Étudiant en Génie Informatique - IIT Sfax</p>

    <nav>
        <ul>
            <li><a href="index.html"><i class="fa-solid fa-house"></i> Accueil</a></li>

            <li><a href="parcours.html"><i class="fa-solid fa-graduation-cap"></i> Parcours</a></li>

            <li><a href="competences.html"><i class="fa-solid fa-code"></i> Compétences</a></li>

            <li><a href="stages.html"><i class="fa-solid fa-briefcase"></i> Stages</a></li>

            <li><a href="evenements.html"><i class="fa-solid fa-calendar"></i> Événements</a></li>

            <li><a href="matieres.html"><i class="fa-solid fa-book"></i> Matières</a></li>

            <li><a href="passions.html"><i class="fa-solid fa-heart"></i> Passions</a></li>

            <li><a href="quiz.html"><i class="fa-solid fa-circle-question"></i> Quiz</a></li>

            <li><a href="contact.html"><i class="fa-solid fa-envelope"></i> Contact</a></li>

            <li><a href="temoignage.html"><i class="fa-solid fa-comment"></i> Témoignage</a></li>
        </ul>
    </nav>
`;

// Récupérer la page actuelle
let pageActuelle = window.location.pathname.split("/").pop();

// Récupérer tous les liens
let liens = document.querySelectorAll("nav a");

// Parcourir les liens
liens.forEach(function(lien) {

    // Supprimer l'ancienne classe actif
    lien.classList.remove("actif");

    // Récupérer le nom de la page du lien
    let pageLien = new URL(lien.href).pathname.split("/").pop();

    // Ajouter actif uniquement à la page actuelle
    if (pageLien === pageActuelle) {
        lien.classList.add("actif");
    }

});