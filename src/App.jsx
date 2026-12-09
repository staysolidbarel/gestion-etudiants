import { Route, Routes } from "react-router-dom";
import Menu from "./components/Menu";
import ListeEtudiants from "./pages/ListeEtudiants";
import DetailEtudiant from "./pages/DetailEtudiants";
import AjouterEtudiant from "./pages/AjouterEtudiants";
import APropos from "./pages/APropos";

function App() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1rem" }}>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<ListeEtudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/ajouter" element={<AjouterEtudiant />} />
          <Route path="/a-propos" element={<APropos />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;