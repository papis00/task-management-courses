import { useState } from "react"
import Filters from "./components/Filters"
import TaskForm from "./components/TaskForm"
import TaskItem from "./components/TaskItem";

function App() {
  const [taches, setTaches] = useState([]);
  const [filtre, setFiltre] = useState('toutes');

  function ajouter(texte) {
    setTaches([...taches, {id: Date.now(), texte, fait: false}]);
  }

  function basculer(id){
    setTaches(taches.map((t) => (t.id === id ? {...t, fait: !t.fait} : t)));

  }

  function supprimer(id) {
    setTaches(taches.filter((t) => t.id !== id))
  }

  const visibles = taches.filter((t) => filtre === 'toutes' ? true : filtre === 'faites' ? t.fait : !t.fait);

  const restantes = taches.filter((t) => !t.fait).length;

   
  return (
    <main>
      <h1>Mes Taches</h1>
      <TaskForm onAdd={ajouter} />
      <Filters actif={filtre} onChange={setFiltre} />
      <p>{restantes} tache(s) a faire </p>
      {visibles.length === 0 ? (
        <p>Aucune tache a afficher</p>
      ) : (
        <ul>
          {visibles.map((t) => (
            <TaskItem key={t.id} tache={t} onToggle={basculer} onDelete={supprimer} />

          ))}
        </ul>
      )}

    </main>
   
  )
   

  
}


export default App