function TaskItem({ tache, onToggle, onDelete }) {
  return (
    <li>
        <label>
            <input type="checkbox" checked={tache.fait} onChange={() => onToggle(tache.id)} />
            <span style={{ textDecoration: tache.fait ? 'line-through' : 'none' }}>{tache.texte}</span>
        </label>

        <button onClick={() => onDelete(tache.id) } aria-label={`supprimer ${tache.texte}`}>X</button>

    </li>
    
  );
}

export default TaskItem