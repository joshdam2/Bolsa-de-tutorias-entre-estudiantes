import * as Tutor from '../models/tutor.model.js';
import * as User from '../models/user.model.js';

export const getProfile = async (req, res) => res.json(await Tutor.profile(req.user.id));
export const saveProfile = async (req, res) => {
  const { nombre, foto, celular, materias, horarios } = req.body;
  if (celular && !/^[0-9+\s-]{7,15}$/.test(celular)) return res.status(400).json({ error: 'Número de celular no válido' });
  await User.updateProfile(req.user.id, { nombre, foto, celular });
  if (Array.isArray(materias)) await Tutor.setSubjects(req.user.id, materias);
  if (Array.isArray(horarios)) await Tutor.setAvailability(req.user.id, horarios);
  res.json(await Tutor.profile(req.user.id));
};
export const getAgenda = async (req, res) => res.json(await Tutor.agenda(req.user.id));
