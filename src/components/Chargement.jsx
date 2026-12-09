function Chargement({ message = "Chargement des étudiants…" }) {
  return (
    <div role="status" aria-live="polite" style={{ padding: "1rem 0" }}>
      <p>{message}</p>
    </div>
  );
}

export default Chargement;