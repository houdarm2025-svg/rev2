import React, { useState } from "react";
import Tab1 from "./Tab1";
import Rech from "./Rech";
function Liste1() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [fil, setFil] = useState("");
  const [sexe, setSexe] = useState("");
  const [note, setNote] = useState("");
  const [img, setImg] = useState("");

  const [etudiant, setEtudiant] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  function Ajouter() {
    const NouveauEtudiant = { nom, prenom, fil, sexe, note, img };
    if (editIndex >= 0) {
      const newList = [...etudiant];
      newList[editIndex] = NouveauEtudiant;
      setEtudiant(newList);
      setEditIndex(-1);
    } else {
      setEtudiant([...etudiant, NouveauEtudiant]);
    }
    Annuler();
  }

  function Annuler() {
    setNom("");
    setPrenom("");
    setFil("");
    setSexe("");
    setNote("");
    setImg("");
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (file) setImg(URL.createObjectURL(file));
  }

  function supprimer(index) {
    setEtudiant(etudiant.filter((_, i) => i !== index));
  }

  function modifier(index) {
    const e = etudiant[index];
    setNom(e.nom);
    setPrenom(e.prenom);
    setFil(e.fil);
    setSexe(e.sexe);
    setNote(e.note);
    setImg(e.img);
    setEditIndex(index);
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>Formulaire Étudiant</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        Nom: <input value={nom} onChange={(e) => setNom(e.target.value)} />
        Prénom: <input value={prenom} onChange={(e) => setPrenom(e.target.value)} />
        Filière:
        <select value={fil} onChange={(e) => setFil(e.target.value)}>
          <option value="">--Choisir--</option>
          <option value="DD">Développement Digital</option>
          <option value="ID">Infrastructure Digital</option>
          <option value="IA">Intelligence Artificielle</option>
          <option value="DW">Développement Web</option>
        </select>
        Sexe:
        <label>
          <input type="radio" name="sexe" value="Homme" onChange={(e) => setSexe(e.target.value)} />
          Homme
        </label>
        <label>
          <input type="radio" name="sexe" value="Femme" onChange={(e) => setSexe(e.target.value)} />
          Femme
        </label>
        Note: <input type="number" value={note} onChange={(e) => setNote(e.target.value)} />
        Image: <input type="file" onChange={handleImage} />
        {img && <img src={img} width="80" alt="preview" />}
      </form>
      <button onClick={Ajouter}>{editIndex >= 0 ? "Modifier" : "Ajouter"}</button>
      <button onClick={Annuler}>Annuler</button>

      <h2>Liste des étudiants</h2>
      <Tab1 etudiant={etudiant} onSupprimer={supprimer} onModifier={modifier} />
      <Rech liste={etudiant} />

    </div>
  );
}

export default Liste1;
