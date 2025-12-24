function CourseFilter(){
return(
    <div>
   Rechercher:
        <input type="text" value={tit} onChange={(e)=>settit(e.target.value)}  name="" id="" />
         <select name="" id="" value={cat} onChange={(e)=>setcat(e.target.value)}>
                    <option value="Philosophique">Philosophique</option>
                    <option value="Phisique">Phisique</option>
                    <option value="Arabe">Arabe</option>
                    <option value="France">France</option>
         </select>
    </div>
)
}
export default CourseFilter;