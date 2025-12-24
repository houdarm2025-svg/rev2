import CourseItem from "./CourseItem";
import img from 'img.jpg';
import { useState } from "react";
function CourseList(props){
    const [cours,setCours]=useState([
        {
            img:"img.jpg",
            categorie:"Philosophique",
            duree:"2h",
            Niveau:"2eme annee",
            descreption:"Cours de hjhfgk"
        },    {
            img:"img.jpg",
            categorie:"Philosophique",
            duree:"2h",
            Niveau:"2eme annee",
            descreption:"Cours de hjhfgk"
        },    {
            img:"img.jpg",
            categorie:"Philosophique",
            duree:"2h",
            Niveau:"2eme annee",
            descreption:"Cours de hjhfgk"
        }  
    ])
return(
    <div>
        {cours.map((c)=>(
         <CourseItem
       key={c.id}
        img={c.props.img}
        categorie={c.props.categorie}
        duree={c.props.duree}
        Niveau={c.props.Niveau}
        descreption={c.props.descreption}
        Supprimer={Supprimer}
        />
        ))}
       
    </div>
)
}
export default  CourseList;