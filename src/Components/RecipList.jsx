import { useState } from 'react';
import RecipItem from './RecipItem';
import img from './R.jpg';

function RecipList({ recipes, setRecipes, onEdit }) {

  function handleSupprimer(id){
    setRecipes(prev => prev.filter(r => r.id !== id));
  }

  function handleDuplicate(r){
    const duplicate = { ...r, id: Date.now() };
    setRecipes(prev => [...prev, duplicate]);
  }

  return (
    <div>
      {recipes.map(r => (
        <RecipItem 
          key={r.id}
          img={r.img}
          title={r.title}
          category={r.category}
          ing={r.ing}
          diff={r.diff}
          des={r.des}
          onEdit={() => onEdit(r)}
          onDuplicate={() => handleDuplicate(r)}
          onSupprimer={() => handleSupprimer(r.id)}
        />
      ))}
    </div>
  );
}

export default RecipList;
