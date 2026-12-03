import { useState } from 'react';

const PostCard = ({ post, user, onDelete, onBook }) => {
  const [slot, setSlot] = useState('');

  return (
    <article className="card">
      <div className="card-top">
        <div className="avatar">{post.foto ? <img src={post.foto} alt="" /> : post.tutor[0]}</div>
        <div>
          <strong>{post.tutor}</strong>
          <span className="muted">★ {Number(post.calificacion).toFixed(1)} · {new Date(post.created_at).toLocaleString('es-BO', { dateStyle: 'medium', timeStyle: 'short' })}</span>
        </div>
        {user?.es_tutor && user.id === post.tutor_id && <button className="link danger" onClick={() => onDelete(post.id)}>Eliminar</button>}
      </div>
      <span className="tag">{post.materia}</span>
      <p>{post.descripcion}</p>
      {user && !user.es_tutor && post.horarios.length > 0 && (
        <div className="book">
          <select value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option value="">Elige un horario</option>
            {post.horarios.map((h) => <option key={h.id} value={h.id}>{h.dia} {h.inicio}–{h.fin}</option>)}
          </select>
          <button className="btn small" disabled={!slot} onClick={() => onBook(post.tutor_id, slot)}>Reservar</button>
        </div>
      )}
    </article>
  );
};

export default PostCard;
