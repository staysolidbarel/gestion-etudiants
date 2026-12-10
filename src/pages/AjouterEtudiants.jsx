import { useState } from "react";
import { useNavigate } from "react-router-dom"; // NOUVEAU
import { API_URL } from "../api"; // NOUVEAU
import Chargement from "../components/Chargement"; // NOUVEAU
import MessageErreur from "../components/MessageErreur";

function AjouterEtudiant() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [filiere, setFiliere] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false); // NOUVEAU
  const navigate = useNavigate(); // NOUVEAU

  async function envoyer(event) { // NOUVEAU : async
    event.preventDefault();

    if (!nom.trim() || !prenom.trim() || !filiere.trim()) {
      setErreur("Tous les champs sont obligatoires.");
      return;
    }

    setErreur("");
    setChargement(true); // NOUVEAU

    // NOUVEAU : tout le bloc try / catch
    try {
      const reponse = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: nom.trim(),
          prenom: prenom.trim(),
          filiere: filiere.trim(),
        }),
      });

      if (!reponse.ok) {
        throw new Error("Erreur serveur");
      }

      navigate("/");
    } catch {
      setErreur(
        "Impossible d'ajouter l'étudiant. Vérifiez que le serveur est lancé."
      );
      setChargement(false);
    }
  }

  return (
    <section>
      <h1>Ajouter un étudiant</h1>

      <form onSubmit={envoyer}>
        <div>
          <label htmlFor="nom">Nom</label>
          <input
            id="nom"
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="prenom">Prénom</label>
          <input
            id="prenom"
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="filiere">Filière</label>
          <input
            id="filiere"
            type="text"
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
          />
        </div>

        {erreur && <MessageErreur message={erreur} />}
        {chargement && <Chargement message="Ajout en cours…" />}

        <button type="submit" disabled={chargement}>
          Ajouter
        </button>
      </form>
    </section>
  );
}

export default AjouterEtudiant;