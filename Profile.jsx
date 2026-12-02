import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import MisTutorias from '../components/MisTutorias.jsx';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const [p, setP] = useState(null);
  const [mat, setMat] = useState('');
  const [msg, setMsg] = useState('');
  const tutor = user.es_tutor;

  useEffect(() => { api.profile().then((d) => { setP(d); setMat(d.materias.join(', ')); }); }, [tutor]);
  if (!p) return null;

  const upd = (k, v) => setP({ ...p, [k]: v });
  const setH = (i, k, v) => upd('horarios', p.horarios.map((h, j) => (j === i ? { ...h, [k]: v } : h)));
  const save = async () => {
    const body = { nombre: p.nombre, foto: p.foto };
    if (tutor) { body.materias = mat.split(',').map((s) => s.trim()).filter(Boolean); body.horarios = p.horarios; body.celular = p.celular || ''; }
    try {
      const r = await api.saveProfile(body);
      setP(r); setMat(r.materias.join(', ')); setUser({ ...user, nombre: r.nombre, foto: r.foto }); setMsg('Perfil guardado');
    } catch (x) { setMsg(x.message); }
  };

  return (
    <main className="profile">
      <div className="card-top">
        <div className="avatar big">{p.foto ? <img src={p.foto} alt="" /> : p.nombre[0]}</div>
        <div><h2>{p.nombre}</h2><span className="muted">Matrícula {p.matricula}{tutor && ` · ★ ${Number(p.calificacion).toFixed(1)}`}</span></div>
      </div>
      <h3>Nombre</h3>
      <input value={p.nombre} onChange={(e) => upd('nombre', e.target.value)} />
      <h3>Foto de perfil (URL)</h3>
      <input value={p.foto || ''} onChange={(e) => upd('foto', e.target.value)} placeholder="https://…" />
      {tutor && (
        <>
          <h3>Número de celular (para que te contacten)</h3>
          <input type="tel" value={p.celular || ''} onChange={(e) => upd('celular', e.target.value)} placeholder="70000000" />
          <h3>Materias que enseño</h3>
          <input value={mat} onChange={(e) => setMat(e.target.value)} placeholder="Cálculo 1, Física 2" />
          <h3>Mi agenda (horarios disponibles)</h3>
          {p.horarios.map((h, i) => (
            <div className="hrow" key={h.id || i}>
              <select value={h.dia} onChange={(e) => setH(i, 'dia', e.target.value)}>{DIAS.map((d) => <option key={d}>{d}</option>)}</select>
              <input type="time" value={h.inicio} onChange={(e) => setH(i, 'inicio', e.target.value)} />
              <input type="time" value={h.fin} onChange={(e) => setH(i, 'fin', e.target.value)} />
              <button className="link danger" onClick={() => upd('horarios', p.horarios.filter((_, j) => j !== i))}>Quitar</button>
            </div>
          ))}
          <button className="link" onClick={() => upd('horarios', [...p.horarios, { dia: 'Lunes', inicio: '08:00', fin: '09:00' }])}>+ Agregar horario</button>
        </>
      )}
      {!tutor && <MisTutorias />}
      <div className="actions">
        <button className="btn" onClick={save}>Guardar</button>
        <button className="link danger" onClick={logout}>Cerrar sesión</button>
      </div>
      {msg && <p className="muted">{msg}</p>}
    </main>
  );
}
