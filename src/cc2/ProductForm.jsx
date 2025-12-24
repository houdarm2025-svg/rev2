import { useState } from "react";
function ProductForm(){
const [nom,setnom]=useState("");
const [prix,setprix]=useState("");
const [cat,setcat]=useState("");
function Enregistrer(){
    const Nouveauprod={
    id:Date.now(),
    nom:nom,
    prix:prix,
    cat:cat
    }
}
return(
    <div>
        <form action="">
            <label htmlFor="">Nom De produit:</label>
            <input type="text" name="" id="" value={nom} onChange={(e)=>setnom(e.target.value)} />
                        <label htmlFor="">Prix De produit:</label>
            <input type="text" name="" id="" value={prix} onChange={(e)=>setprix(e.target.value)} />
                        <label htmlFor="">Liste  De categories des produit:</label>
                        <select name="" id="" value={cat} onChange={(e)=>setcat(e.target.value)}>
                            <option value="Numerique">Numerique</option>
                            <option value="Informatique">Informatique</option>
                            <option value="Accessoires">Accessoires</option>
                            
                        </select>
<button type="submit" onClick={Enregistrer}>Ajouter Produit</button>

        </form>
    </div>
)

}
export default ProductForm;