// Escritorio: panel fijo a la derecha · Celular: barra compacta fija bajo la cabecera
const SearchPanel = ({ q, setQ }) => {
  return (
    <aside className="side search">
      <label>Buscar por materia</label>
      <input type="search" placeholder="Buscar materia… (ej. Cálculo)" value={q} onChange={(e) => setQ(e.target.value)} />
    </aside>
  );
};

export default SearchPanel;
