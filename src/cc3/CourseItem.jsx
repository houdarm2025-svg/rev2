function CourseItem(props){
    function Modifier(){
        console.log("Modif")
        
    }
    function Supprimer(){
        console.log("supp")
    }
return (
    <div>
        <img src={props.img} alt="" />
        <h2>{props.title}</h2>
        <ul >
            {props.liistes &&props.liistes.map((i,index)=>
            <li key={index}>{i}</li>
            )}
        </ul>
        <span>{props.durre}</span> <br />
        <p>{props.niveau}</p>
        <p>{props.description}</p>
        <button onClick={()=>Supprimer(props.id)}></button>
    </div>
)
}
export default CourseItem;