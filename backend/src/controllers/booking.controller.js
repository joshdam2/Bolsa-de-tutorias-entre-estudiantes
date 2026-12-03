import * as Booking from '../models/booking.model.js';

export const create = async (req, res) => {
  const b = await Booking.create(req.user.id, req.body.availability_id);
  b ? res.status(201).json(b) : res.status(409).json({ error: 'Ese horario ya fue reservado o no está disponible' });
};
export const mine = async (req, res) => res.json(await Booking.mine(req.user.id));
export const setEstado = async (req, res) => {
  const { estado } = req.body;
  if (!['aceptada', 'rechazada', 'realizada'].includes(estado)) return res.status(400).json({ error: 'Estado no válido' });
  const b = await Booking.setEstado(req.params.id, req.user.id, estado);
  b ? res.json(b) : res.status(409).json({ error: 'No se puede cambiar el estado de esta cita' });
};
export const rate = async (req, res) => {
  const { rating, texto } = req.body;
  if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ error: 'La calificación debe ser de 1 a 5' });
  const c = await Booking.rate(req.params.id, req.user.id, rating, texto || '');
  c ? res.status(201).json(c) : res.status(409).json({ error: 'Solo puedes calificar una vez, y después de que el tutor marque la tutoría como realizada' });
};
