function APropos() {
  return (
    <section>
      <h1>À propos du projet</h1>
      <p>
        Cette application web permet de gérer la liste des étudiants d’une
        promotion : consulter l’effectif, afficher la fiche détaillée d’un
        étudiant et en enregistrer de nouveaux.
      </p>

      <h2>Équipe — Groupe 3</h2>
      <ul>
        <li>
          <strong>Neil Tshibassu :</strong> Architecture de base, routage,
          navigation, composants communs, page À propos et dépôt GitHub
        </li>
        <li>
          <strong>Daniella Kahama :</strong> Liste des étudiants et page de
          détail d’un étudiant
        </li>
        <li>
          <strong>Patrick Mbala :</strong> Formulaire d’ajout d’un étudiant
        </li>
      </ul>

      <h2>Technologies utilisées</h2>
      <ul>
        <li>React &amp; Vite</li>
        <li>React Router DOM (navigation multi-pages)</li>
        <li>JSON Server (API REST locale)</li>
      </ul>
    </section>
  );
}

export default APropos;