import { useState } from "react";

function CourseForm({ addCourse, updateCourse, courseEdit, clearEdit }) {
  const [titre, setTitre] = useState(courseEdit ? courseEdit.titre : "");
  const [cat, setCat] = useState(courseEdit ? courseEdit.cat : "");
  const [durree, setDur] = useState(courseEdit ? courseEdit.durree : "");
  const [niv, setNiv] = useState(courseEdit ? courseEdit.niv : "");
  const [des, setDes] = useState(courseEdit ? courseEdit.des : "");
  const [img, setImg] = useState(courseEdit ? courseEdit.img : null);

  function handleAdd(e) {
    e.preventDefault();
    const newCourse = {
      id: Date.now(),
      titre,
      cat,
      durree,
      niv,
      des,
      img
    };
    addCourse(newCourse);
    resetForm();
  }

  function handleUpdate(e) {
    e.preventDefault();
    if (!courseEdit) return; // si aucun cours sélectionné, ne rien faire
    const updatedCourse = {
      id: courseEdit.id,
      titre,
      cat,
      durree,
      niv,
      des,
      img
    };
    updateCourse(updatedCourse);
    clearEdit();
    resetForm();
  }

  function resetForm() {
    setTitre("");
    setCat("");
    setDur("");
    setNiv("");
    setDes("");
    setImg(null);
  }

  return (
    <div>
      <form>
        <input
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          placeholder="Titre"
          required
        />

        <select value={cat} onChange={(e) => setCat(e.target.value)} required>
          <option value="">Sélectionner une catégorie</option>
          <option value="Philosophique">Philosophique</option>
          <option value="Physique">Physique</option>
          <option value="Arabe">Arabe</option>
          <option value="Français">Français</option>
        </select>

        <input
          type="number"
          value={durree}
          onChange={(e) => setDur(e.target.value)}
          placeholder="Durée"
        />

        <div>
          <label>
            <input
              type="radio"
              name="niveau"
              value="Niveau1"
              checked={niv === "Niveau1"}
              onChange={(e) => setNiv(e.target.value)}
            />
            Niveau1
          </label>
          <label>
            <input
              type="radio"
              name="niveau"
              value="Niveau2"
              checked={niv === "Niveau2"}
              onChange={(e) => setNiv(e.target.value)}
            />
            Niveau2
          </label>
        </div>

        <textarea
          value={des}
          onChange={(e) => setDes(e.target.value)}
          placeholder="Description"
        />

        <input type="file" onChange={(e) => setImg(e.target.files[0])} />

        {/* Boutons séparés */}
        <button onClick={handleAdd} type="submit">Ajouter</button>
        <button onClick={handleUpdate} type="submit">Modifier</button>
      </form>
    </div>
  );
}

export default CourseForm;
 function updateCourse(updatedCourse) {
    setCourses(
      courses.map(c =>
        c.id === updatedCourse.id ? updatedCourse : c
      )
    );