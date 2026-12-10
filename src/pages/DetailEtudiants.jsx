function DetailEtudiant() {
  return (
    <section>
      <h1>Détail d’un étudiant</h1>
    </section>
  );
}

export default DetailEtudiant;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";
import Chargement from "../components/Chargement";
import MessageErreur from "../components/MessageErreur";

function ListeEtudiants() {
  const [etudiants, setEtudiants] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let actif = true;

    async function chargerEtudiants() {
      setChargement(true);
      setErreur(null);

      try {
        const reponse = await fetch(API_URL);
        if (!reponse.ok) {
          throw new Error("Impossible de charger la liste des étudiants.");
        }
        const donnees = await reponse.json();
        if (actif) {
          setEtudiants(Array.isArray(donnees) ? donnees : []);
        }
      } catch (err) {
        if (actif) {
          setErreur(err.message || "Erreur lors du chargement des étudiants.");
        }
      } finally {
        if (actif) {
          setChargement(false);
        }
      }
    }

    chargerEtudiants();

    return () => {
      actif = false;
    };
  }, []);

  if (chargement) {
    return <Chargement />;
  }

  if (erreur) {
    return <MessageErreur message={erreur} />;
  }

  return (
    <section>
      <h1>Liste des étudiants</h1>

      {etudiants.length === 0 ? (
        <p>Aucun étudiant enregistré pour le moment.</p>
      ) : (
        <ul>
          {etudiants.map((etudiant) => (
            <li key={etudiant.id}>
              <span>
                {etudiant.nom} {etudiant.prenom} — {etudiant.filiere}
              </span>{" "}
              <Link to={`/etudiants/${etudiant.id}`}>Voir le détail</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListeEtudiants;