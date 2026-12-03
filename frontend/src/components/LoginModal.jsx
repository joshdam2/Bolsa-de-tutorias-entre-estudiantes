import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

export default function LoginModal() {
  const { loginOpen, setLoginOpen, login } = useAuth();
  const [f, setF] = useState({ matricula: '', password: '' });
  const [err, setErr] = useState('');
  if (!loginOpen) return null;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { login(await api.login(f)); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="overlay" onClick={() => setLoginOpen(false)}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>Iniciar sesión</h2>
        <input placeholder="Matrícula universitaria" value={f.matricula} onChange={set('matricula')} required />
        <input type="password" placeholder="Contraseña" value={f.password} onChange={set('password')} required />
        {err && <p className="error">{err}</p>}
        <button className="btn" type="submit">Entrar</button>
      </form>
    </div>
  );
}
