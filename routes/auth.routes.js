import { Router } from 'express';
import wrap from '../middleware/wrap.js';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/auth.controller.js';
const r = Router();
r.post('/login', wrap(c.login));
r.get('/me', auth, wrap(c.me));
r.put('/me/tutor', auth, wrap(c.setTutor));   // cambia el estado estudiante <-> tutor
export default r;
