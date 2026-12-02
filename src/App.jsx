import { useState } from "react";
import { PanierContext } from "./components/PanierContext";
import Produits from "./components/Produits";
import Navbar from "./components/Navbar";
import Panier from "./components/Panier";

function App() { 

  const [panier, setPanier] = useState([]);

  return (
    <PanierContext.Provider value={{ panier, setPanier }}>
      <Navbar />
      <Produits />
      <Panier />

    </PanierContext.Provider>
     
  );
  
}

// useContext
// context permet de rendre une valeur disponible a plusieurs composants descendants

// createContext() --> cree l'objet de contexte
// Provider ---> fournit une valeur aux composants descendants
// useContext(MonContext) ---> lit la valeur du contexte dans un composant 

// le provider doit englober les composants qui ont besoin de la valeur. Un composant situe en dehors
//de ce provider ne recoit pas cette valeur fournie par lui

export default App