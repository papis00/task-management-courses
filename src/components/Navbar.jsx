import { useContext } from "react"
import { PanierContext } from "./PanierContext"

function Navbar() {

  const { panier } = useContext(PanierContext);

  return <header>Ma boutique - Panier : {panier.length} </header>
}

export default Navbar