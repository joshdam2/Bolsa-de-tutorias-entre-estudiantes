import { useState } from 'react';
import { api } from '../services/api.js';

const PostForm = ({ onCreated }) => {
  const [materia, setMateria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.createPost({ materia, descripcion });
      setMateria('');
      setDescripcion('');
      setErr('');
      onCreated();
    }
    catch (x) {
      setErr(x.message);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>Publicar una materia</h3>
      <input placeholder="Materia (ej. Cálculo 1)" value={materia} onChange={(e) => setMateria(e.target.value)} required />
      <textarea rows="3" placeholder="Describe lo que enseñas" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
      {err && <p className="error">{err}</p>}
      <button className="btn" type="submit">Publicar</button>
    </form>
  );
};

export default PostForm;
