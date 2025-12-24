import React from "react";

function Tab1({ etudiant, onSupprimer, onModifier }) {
  const thTdStyle = {
    border: "1px solid #bcd0ff",
    padding: "10px",
    textAlign: "center",
  };
  const thStyle = { ...thTdStyle, background: "#d4e7ff", color: "#1a3b6f" };

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
      <thead>
        <tr>
          <th style={thStyle}>Nom</th>
          <th style={thStyle}>Prénom</th>
          <th style={thStyle}>Filière</th>
          <th style={thStyle}>Sexe</th>
          <th style={thStyle}>Note</th>
          <th style={thStyle}>Image</th>
          <th style={thStyle}>Supprimer</th>
          <th style={thStyle}>Modifier</th>
        </tr>
      </thead>
      <tbody>
        {etudiant.map((e, i) => (
          <tr key={i}>
            <td style={thTdStyle}>{e.nom}</td>
            <td style={thTdStyle}>{e.prenom}</td>
            <td style={thTdStyle}>{e.fil}</td>
            <td style={thTdStyle}>{e.sexe}</td>
            <td style={thTdStyle}>{e.note}</td>
            <td style={thTdStyle}>
              {e.img ? <img src={e.img} width="80" alt="img" /> : "Aucune"}
            </td>
            <td>
              <button
                style={{ backgroundColor: "red", color: "white", borderRadius: "10px", border: "none", padding: "5px" }}
                onClick={() => onSupprimer(i)}
              >
                Supprimer
              </button>
            </td>
            <td>
              <button
                style={{ backgroundColor: "green", color: "white", borderRadius: "10px", border: "none", padding: "5px" }}
                onClick={() => onModifier(i)}
              >
                Modifier
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Tab1;
