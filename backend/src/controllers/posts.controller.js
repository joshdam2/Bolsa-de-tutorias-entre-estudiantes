import * as Post from '../models/post.model.js';
import * as User from '../models/user.model.js';

export const list = async (req, res) => res.json(await Post.list(req.query.q?.trim() || null));
export const create = async (req, res) => {
  const u = await User.findById(req.user.id);
  if (!u.es_tutor) return res.status(403).json({ error: 'Activa el modo tutor para publicar' });
  const { materia, descripcion } = req.body;
  if (!materia?.trim()) return res.status(400).json({ error: 'La materia es obligatoria' });
  res.status(201).json(await Post.create(u.id, materia.trim(), descripcion?.trim() || ''));
};
export const remove = async (req, res) => {
  const ok = await Post.remove(req.params.id, req.user.id);
  ok ? res.json({ ok: true }) : res.status(404).json({ error: 'Publicación no encontrada' });
};
