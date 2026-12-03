import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const ESTADO = { pendiente: 'Esperando confirmación del tutor', aceptada: 'Aceptada', rechazada: 'Rechazada por el tutor', realizada: 'Realizada' };

export default function MisTutorias() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({});   // { [idCita]: { rating, texto } }
  const load = () => api.myBookings().then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const set = (id, k, v) => setForm({ ...form, [id]: { ...form[id], [k]: v } });
  const send = async (id) => {
    const f = form[id] || {};
    try { await api.rate(id, { rating: Number(f.rating), texto: f.texto || '' }); load(); } catch (x) { alert(x.message); }
  };

  return (
    <>
      <h3>Mis tutorías</h3>
      {list.length === 0 && <p className="muted">Aún no has reservado tutorías.</p>}
      {list.map((b) => (
        <div className="card cita-card" key={b.id}>
          <p className="row"><b>{b.tutor}</b><span>{b.dia} {b.inicio}–{b.fin}</span></p>
          <p className="muted">{ESTADO[b.estado]}</p>
          {b.celular && b.estado === 'aceptada' && <p className="muted">Contacto: {b.celular}</p>}
          {b.estado === 'realizada' && b.calificada && <p className="muted">Ya calificaste esta tutoría ✓</p>}
          {b.estado === 'realizada' && !b.calificada && (
            <div>
              <select value={form[b.id]?.rating || ''} onChange={(e) => set(b.id, 'rating', e.target.value)}>
                <option value="">Calificación</option>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
              </select>
              <input placeholder="Comentario (opcional)" value={form[b.id]?.texto || ''} onChange={(e) => set(b.id, 'texto', e.target.value)} />
              <button className="btn small" disabled={!form[b.id]?.rating} onClick={() => send(b.id)}>Calificar</button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
