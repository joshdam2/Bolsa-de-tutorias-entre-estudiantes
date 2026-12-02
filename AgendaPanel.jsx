import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function AgendaPanel() {
  const [a, setA] = useState({ citas: [], comentarios: [] });
  const load = () => api.agenda().then(setA).catch(() => {});
  useEffect(() => { load(); }, []);
  const cambiar = async (id, estado) => { try { await api.setEstado(id, estado); load(); } catch (x) { alert(x.message); } };

  return (
    <aside className="side agenda">
      <h3>Mi agenda</h3>
      <h4>Citas reservadas</h4>
      {a.citas.length ? a.citas.map((c) => (
        <div key={c.id} className="cita">
          <p className="row"><b>{c.dia} {c.inicio}–{c.fin}</b><span>{c.estudiante}</span></p>
          <p className="muted">{c.estado === 'pendiente' ? 'Pendiente de tu confirmación' : 'Aceptada'}</p>
          <div className="cita-actions">
            {c.estado === 'pendiente' && <button className="link" onClick={() => cambiar(c.id, 'aceptada')}>Aceptar</button>}
            {c.estado === 'aceptada' && <button className="link" onClick={() => cambiar(c.id, 'realizada')}>Realizado</button>}
            <button className="link danger" onClick={() => cambiar(c.id, 'rechazada')}>Rechazar</button>
          </div>
        </div>
      )) : <p className="muted">Aún no tienes citas.</p>}
      <h4>Comentarios</h4>
      {a.comentarios.length
        ? a.comentarios.map((c) => <p key={c.id} className="muted">★ {c.rating} · <b>{c.estudiante}</b>: {c.texto}</p>)
        : <p className="muted">Aún no tienes comentarios.</p>}
    </aside>
  );
}
