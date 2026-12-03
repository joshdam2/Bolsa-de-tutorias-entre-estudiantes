
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

const LoginModal = () => {
  const { loginOpen, setLoginOpen, login } = useAuth();
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({ matricula: '', nombre: '', password: '' });
  const [err, setErr] = useState('');
  if (!loginOpen) return null;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { login(await (reg ? api.register : api.login)(f)); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="overlay" onClick={() => setLoginOpen(false)}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{reg ? 'Crear cuenta' : 'Iniciar sesión'}</h2>
        <input placeholder="Matrícula universitaria" value={f.matricula} onChange={set('matricula')} required />
        {reg && <input placeholder="Nombre completo" value={f.nombre} onChange={set('nombre')} required />}
        <input type="password" placeholder="Contraseña" value={f.password} onChange={set('password')} required />
        {err && <p className="error">{err}</p>}
        <button className="btn" type="submit">{reg ? 'Registrarme' : 'Entrar'}</button>
        <button type="button" className="link" onClick={() => setReg(!reg)}>{reg ? 'Ya tengo cuenta' : 'Crear cuenta'}</button>
      </form>
    </div>
  );
};

export default LoginModal;
