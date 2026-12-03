import { Router } from 'express';
import wrap from '../middleware/wrap.js';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/booking.controller.js';
const r = Router();
r.post('/', auth, wrap(c.create));               // estudiante reserva un horario
r.get('/mine', auth, wrap(c.mine));              // reservas del estudiante
r.put('/:id/estado', auth, wrap(c.setEstado));   // tutor: aceptada | rechazada | realizada
r.post('/:id/rating', auth, wrap(c.rate));       // estudiante califica (una vez por cita)
export default r;
