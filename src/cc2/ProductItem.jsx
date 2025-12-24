function ProductItem(props){
return(
    <div>
        <img src={props.img} alt="" />
        <h2>{props.name}</h2>
        <p>{props.price}</p>
        <p>{props.categories}</p>
        <button onClick={supprimer}></button>
    </div>
)
}
export default ProductItem;