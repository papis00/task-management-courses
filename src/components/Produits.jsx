import { useContext } from "react"
import { PanierContext } from "./PanierContext"

function Produits() {

  const { panier, setPanier } = useContext(PanierContext);

  
  function ajouterProduit(nom) { 

    setPanier([...panier, nom])  

  }
  return (
    <section>
      <h2>Produits</h2>
      <button onClick={() => ajouterProduit("Ordinateur")}>Ajouter un ordinateur</button>
      <button onClick={() => ajouterProduit("Telephone")}>Ajouter un telephone</button>
    </section>


  )
}

export default Produits