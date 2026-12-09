import { NavLink } from "react-router-dom";

function Menu() {
  const styleLien = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: isActive ? "underline" : "none",
  });

  return (
    <header style={{ borderBottom: "1px solid #ddd", marginBottom: "1.5rem" }}>
      <nav
        aria-label="Navigation principale"
        style={{
          display: "flex",
          gap: "1.25rem",
          padding: "1rem 0",
          alignItems: "center",
        }}
      >
        <NavLink to="/" end style={styleLien}>
          Accueil
        </NavLink>
        <NavLink to="/ajouter" style={styleLien}>
          Ajouter un étudiant
        </NavLink>
        <NavLink to="/a-propos" style={styleLien}>
          À propos
        </NavLink>
      </nav>
    </header>
  );
}

export default Menu;