function RecipeItem2(props){
    return(
        <div>
    <img src={props.strInstructions} alt="" />
        <h2>{props.nom}</h2>
        <ul>
            {props.listes &&props.listes.map((i,index)=>(
        <li key={index}>{i}</li>
        )
        )}
        </ul>
        <button type="submit">🦋</button>
        <button>Voir details</button>
        <button>Source</button>
        </div>
    )

}
export default RecipeItem2;