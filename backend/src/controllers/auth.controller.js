import bcrypt from 'bcryptjs';
import * as User from '../models/user.model.js';
import { sign } from '../middleware/auth.js';

export const login = async (req, res) => {
  const { matricula, password } = req.body;
  const u = await User.findByMatricula(matricula);
  if (!u || !(await bcrypt.compare(password || '', u.password_hash)))
    return res.status(401).json({ error: 'Matrícula o contraseña incorrecta' });
  const { password_hash, ...user } = u;
  res.json({ token: sign(user), user });
};
export const me = async (req, res) => res.json(await User.findById(req.user.id));
export const setTutor = async (req, res) => res.json(await User.setTutor(req.user.id, !!req.body.es_tutor));
