
function Filters({ actif, onChange}) {

    const FILTRES = [
        {valeur: 'toutes', label: 'Toutes' },
        {valeur: 'afaire', label: 'A faire' },
        {valeur: 'faites', label: 'Faites' }
    ];

  return (
    <div aria-label='Filtrer les taches '>
        { FILTRES.map((f) => (
            <button
            key={f.valeur}
            aria-pressed={actif === f.valeur} // toutes === toutes => true; toutes === afaire => false
            onClick={() => onChange(f.valeur)}
            >
                {f.label}

            </button>
        )) }

    </div>
  )
}

export default Filters