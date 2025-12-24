function RecipItem(props) {
  return (
    <div style={{
      width: '380px',
      border: '1px solid #e5e7eb',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      backgroundColor: '#fff',
      fontFamily: 'Arial, sans-serif',
      marginBottom: '20px'
    }}>
      <img src={props.img} alt={props.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />

      <div style={{ padding: '20px' }}>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '1.5rem', fontWeight: '600' }}>{props.title}</h2>
        <p style={{ margin: '0 0 16px 0', fontStyle: 'italic', color:'#636e72' }}>{props.category}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          {props.ing?.map((i,index) => (
            <span key={index} style={{ padding:'5px 12px', background:'#f8f9fa', borderRadius:'30px', fontSize:'0.9rem' }}>
              {i}
            </span>
          ))}
        </div>

        <p style={{ margin:'0 0 12px 0' }}>Difficulté: <b>{props.diff}</b></p>
        <p style={{ margin:'0 0 16px 0', fontSize:'0.85rem', color:'#95a5a6' }}>{props.des}</p>

        <div style={{ display:'flex', gap:'10px' }}>
          <button style={buttonStyle1} onClick={props.onEdit}>Modifier</button>
          <button style={buttonStyle2} onClick={props.onDuplicate}>Dupliquer</button>
          <button style={buttonStyle3} onClick={props.onSupprimer}>Supprimer</button>
        </div>
      </div>
    </div>
  )
}

const buttonStyle1 = { flex:1, padding:'10px', borderRadius:'8px', border:'none', background:'#f1f2f6', cursor:'pointer' };
const buttonStyle2 = { flex:1, padding:'10px', borderRadius:'8px', border:'none', background:'#3498db', color:'#fff', cursor:'pointer' };
const buttonStyle3 = { flex:1, padding:'10px', borderRadius:'8px', border:'none', background:'#e74c3c', color:'#fff', cursor:'pointer' };

export default RecipItem;
