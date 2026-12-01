import { UserContext } from "./components/UserContext";
import Menu from './components/Menu';

function App() { 


  const utilisateur = "Papis";


  return (
    <UserContext.Provider value={utilisateur}>
      <Menu />
    </UserContext.Provider>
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