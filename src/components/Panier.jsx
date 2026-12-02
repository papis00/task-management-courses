import { useContext } from "react"
import { PanierContext } from "./PanierContext"

function Panier() {

  const { panier } = useContext(PanierContext);

  return (
    <section>
      <h2>Mon panier</h2>
      {panier.lenght === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul>
          {panier.map((produit, index) => (
            <li key={index}>{produit}</li>
        ))}

        </ul>
       
      )}

    </section>
  )
}

export default Panier