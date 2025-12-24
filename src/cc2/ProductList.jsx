import img from './img.jpg';
import { useState } from 'react';
import ProductItem from './ProductItem';

function ProductList() {
  const [prod, setProd] = useState([
    {
      img: img,
      name: "Téléphone",
      price: "10000 Dh",
      categories: "Numérique"
    },
    {
      img: img,
      name: "PC Portable",
      price: "15000 Dh",
      categories: "Informatique"
    },
    {
      img: img,
      name: "Casque Audio",
      price: "500 Dh",
      categories: "Accessoires"
    }
  ]);
function handleDelete(id){
  setProd(prev=>prev.filter(i=>i.id!==id))
}
  return (
    <div>
      {prod.map((p, index) => (
        <ProductItem
          key={index}      // obligatoire pour React
          id={index}
          img={p.img}
          name={p.name}
          price={p.price}
          categories={p.categories}
          ondelete={() => handleDelete(r)}

        />
      ))}
    </div>
  );
}

export default ProductList;
