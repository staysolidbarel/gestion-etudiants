function MessageErreur({
  message = "Une erreur est survenue. Impossible de récupérer les étudiants.",
}) {
  return (
    <div
      role="alert"
      style={{
        padding: "0.75rem 1rem",
        border: "1px solid #d32f2f",
        borderRadius: "6px",
        color: "#b71c1c",
        backgroundColor: "#ffebee",
        margin: "1rem 0",
      }}
    >
      <p style={{ margin: 0 }}>{message}</p>
    </div>
  );
}

export default MessageErreur;