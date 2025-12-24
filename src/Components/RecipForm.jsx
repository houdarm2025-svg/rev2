import { useState, useEffect } from 'react';
import img from './R.jpg';

function RecipForm({ onAdd, onUpdate, recipe, onClose }) {
  const [nom, setNom] = useState("");
  const [category, setCategory] = useState("");
  const [dif, setDif] = useState("");
  const [des, setDes] = useState("");
  const [file, setFile] = useState(null);
  const [ing, setIng] = useState("");

  useEffect(() => {
    if (recipe) {
      setNom(recipe.title);
      setCategory(recipe.category);
      setDif(recipe.diff);
      setDes(recipe.des);
      setIng(recipe.ing.join(", "));
      setFile(null);
    } else {
      Annuler();
    }
  }, [recipe]);

  function Annuler() {
    setNom("");
    setCategory("");
    setDif("");
    setDes("");
    setFile(null);
    setIng("");
  }

  function handleSubmit(e){
    e.preventDefault();
    const newRecette = {
      id: Date.now(),
      img:img,
      title: nom,
      category: category,
      ing: ing.split(",").map(i => i.trim()),
      diff: dif,
      des: des
    };

    if(recipe && onUpdate){
      onUpdate(newRecette);
    } else if(onAdd){
      onAdd(newRecette);
    }

    Annuler();
    if(onClose) onClose();
  }

  return (
    <div style={formContainerStyle}>
      <b style={{ fontSize: "20px" }}>{recipe ? "Modifier recette" : "Nouvelle recette"}</b>
      <button style={closeBtnStyle} onClick={onClose}>Fermer</button>

      <form onSubmit={handleSubmit} style={{ marginTop:"20px" }}>
        <label style={{ fontWeight:"bold" }}>Nom</label>
        <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} style={inputStyle} required/>

        <label style={{ fontWeight:"bold" }}>Catégorie</label>
        <select value={category} onChange={(e)=>setCategory(e.target.value)} style={inputStyle} required>
          <option value="">--Choisir--</option>
          <option value="Entree">Entree</option>
          <option value="Plat">Plat</option>
          <option value="Dessert">Dessert</option>
          <option value="Boisson">Boisson</option>
        </select>

        <label style={{ fontWeight:"bold" }}>Difficulté:</label>
        <input type="text" value={dif} onChange={(e)=>setDif(e.target.value)} style={inputStyle} required/>

        <label style={{ fontWeight:"bold" }}>Description</label>
        <textarea value={des} onChange={(e)=>setDes(e.target.value)} style={textareaStyle} required></textarea>

        <label style={{ fontWeight:"bold" }}>Ingrédients (séparés par virgule)</label>
        <input type="text" value={ing} onChange={(e)=>setIng(e.target.value)} style={inputStyle} required/>

        <label style={{ fontWeight:"bold" }}>Image</label>
        <input type="file" onChange={(e)=>setFile(e.target.files[0])} style={{ margin:"10px 0 20px 0"}}/>

        <button type="submit" style={buttonStyle}>{recipe ? "Modifier" : "Enregistrer"}</button>
        <button type="button" onClick={Annuler} style={buttonAnnulerStyle}>Annuler</button>
      </form>
    </div>
  );
}

const formContainerStyle = { width:"400px", margin:"20px auto", padding:"20px", borderRadius:"16px", background:"#fff", boxShadow:"0 6px 20px rgba(0,0,0,0.12)", fontFamily:"Arial", position:"relative" };
const closeBtnStyle = { position:"absolute", top:"16px", right:"16px", background:"crimson", color:"white", border:"none", padding:"6px 12px", borderRadius:"8px", cursor:"pointer" };
const inputStyle = { width:"100%", padding:"8px", margin:"6px 0 14px 0", borderRadius:"8px", border:"1px solid #ccc" };
const textareaStyle = { width:"100%", height:"80px", padding:"8px", margin:"6px 0 14px 0", borderRadius:"8px", border:"1px solid #ccc" };
const buttonStyle = { width:"100%", padding:"10px", background:"#2d8cff", color:"white", border:"none", borderRadius:"10px", cursor:"pointer", marginBottom:"10px", fontSize:"16px" };
const buttonAnnulerStyle = { width:"100%", padding:"10px", background:"#ff4d4d", color:"white", border:"none", borderRadius:"10px", cursor:"pointer", fontSize:"16px" };

export default RecipForm;
