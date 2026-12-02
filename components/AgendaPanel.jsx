import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AgendaPanel = () => {
  const [a, setA] = useState({ citas: [], comentarios: [] });

  useEffect(() => {
    api.agenda().then(setA).catch(() => {});
  }, []);

  return (
    <aside className="side agenda">
      <h3>Mi agenda</h3>
      <h4>Citas reservadas</h4>
      {a.citas.length
        ? a.citas.map((c) => <p key={c.id} className="row"><b>{c.dia} {c.inicio}–{c.fin}</b><span>{c.estudiante}</span></p>)
        : <p className="muted">Aún no tienes citas.</p>}
      <h4>Comentarios</h4>
      {a.comentarios.length
        ? a.comentarios.map((c) => <p key={c.id} className="muted">★ {c.rating} · <b>{c.estudiante}</b>: {c.texto}</p>)
        : <p className="muted">Aún no tienes comentarios.</p>}
    </aside>
  );
};

export default AgendaPanel;
