import React, { useState } from "react";

function Rech({ liste = [] }) {
  const [nom, setNom] = useState("");
  const [fil, setFil] = useState("");

  const listeFiltree = liste.filter(
    (l) =>
      l.nom.toLowerCase().includes(nom.toLowerCase()) &&
      l.fil.toLowerCase().includes(fil.toLowerCase())
  );

  return (
    <div>
      <h1>Recherche Étudiants</h1>
      Nom: <input value={nom} onChange={(e) => setNom(e.target.value)} />
      Filière:
      <select value={fil} onChange={(e) => setFil(e.target.value)}>
        <option value="">--Choisir--</option>
        <option value="DD">Développement Digital</option>
        <option value="ID">Infrastructure Digital</option>
        <option value="IA">Intelligence Artificielle</option>
        <option value="DW">Développement Web</option>
      </select>

      <h2>Résultats</h2>
      {listeFiltree.length > 0 ? (
        listeFiltree.map((e, i) => (
          <div key={i}>
            {e.nom} - {e.prenom} - {e.fil} - {e.sexe} - {e.note}
          </div>
        ))
      ) : (
        <div>Aucun étudiant trouvé</div>
      )}
    </div>
  );
}

export default Rech;
