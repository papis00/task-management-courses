import { useState } from "react"

function TaskForm( {onAdd } ) {
    const [texte, setTexte] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        const propre = texte.trim();
        if (!propre) return;
        onAdd(propre);
        setTexte('');

    }
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="nouvelle">Nouvelle tache</label>
        <input
        id="nouvelle" 
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        />

        <button type="submit">Ajouter</button>
    </form>
  )
}

export default TaskForm