  

  function Pokemon(props){
    return(
        <div className="poke-container">
            <div className="poke-card">
            <div className="one-poke">
             <h1>{props.name}</h1>
             <h2>{props.type}</h2>
             </div>
           </div>
        </div>
    )
  }

  export default Pokemon;