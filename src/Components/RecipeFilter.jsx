function RecipeFilter({ search, setSearch, category, setCategory }) {
  return (
    <div style={{ display:"flex", gap:"10px", marginBottom:"20px" }}>
      <input 
        type="text"
        placeholder="Rechercher par nom..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ flex:1, padding:"8px", borderRadius:"8px", border:"1px solid #ccc" }}
      />
      <select 
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
        style={{ flex:1, padding:"8px", borderRadius:"8px", border:"1px solid #ccc" }}
      >
        <option value="">Toutes catégories</option>
        <option value="Entree">Entree</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}

export default RecipeFilter;
