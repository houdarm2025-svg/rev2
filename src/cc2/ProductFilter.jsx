import {usestate} from 'react'
const [rechnom,setrechnom]=usestate("");
const [cat,setcat]=usestate("");
const [re,setre]=usestate("");
function ProductFilter(){
    const filtrer=re.filtrer(r=>r.rechnom.tolowercase().includes(rechnom.tolowercase()&& cat===""|| r.cat===cat))
    return(
        <div>
    <input type="text" name="" id="" value={rechnom} onChange={(e)=>setrechnom(e.target.value)} />
    <select name="" id="" value={cat} onChange={(e)=>setcat(e.target.value)}>
        <option value="Numerique">Numerique</option>
        <option value="Informatique">Informatique</option>
        <option value="Accessoir">Accessoir</option>
    </select>
    </div> 
    
)
}
export default ProductFilter;